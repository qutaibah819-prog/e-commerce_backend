BEGIN
  EXECUTE IMMEDIATE 'DROP PACKAGE pkg_orders';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -4043 THEN
      RAISE;
    END IF;
END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TYPE t_order_item_tab';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -4043 THEN
      RAISE;
    END IF;
END;
/

BEGIN
  EXECUTE IMMEDIATE 'DROP TYPE t_order_item_obj';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -4043 THEN
      RAISE;
    END IF;
END;
/

CREATE OR REPLACE TYPE t_order_item_obj AS OBJECT (
  product_id NUMBER,
  quantity NUMBER
);
/

CREATE OR REPLACE TYPE t_order_item_tab AS TABLE OF t_order_item_obj;
/

CREATE OR REPLACE PACKAGE pkg_orders AS
  PROCEDURE create_order(
    p_user_id IN NUMBER,
    p_shipping_address IN VARCHAR2,
    p_payment_method IN VARCHAR2,
    p_items IN t_order_item_tab,
    p_order_id OUT NUMBER,
    p_total_amount OUT NUMBER,
    p_status OUT VARCHAR2
  );

  PROCEDURE cancel_order(
    p_order_id IN NUMBER,
    p_status OUT VARCHAR2
  );

  PROCEDURE get_order_details(
    p_order_id IN NUMBER,
    p_order_cursor OUT SYS_REFCURSOR,
    p_items_cursor OUT SYS_REFCURSOR
  );
END pkg_orders;
/

CREATE OR REPLACE PACKAGE BODY pkg_orders AS
  PROCEDURE create_order(
    p_user_id IN NUMBER,
    p_shipping_address IN VARCHAR2,
    p_payment_method IN VARCHAR2,
    p_items IN t_order_item_tab,
    p_order_id OUT NUMBER,
    p_total_amount OUT NUMBER,
    p_status OUT VARCHAR2
  ) IS
    v_price NUMBER;
  BEGIN
    p_total_amount := 0;
    p_status := 'SUCCESS';

    IF p_items IS NULL OR p_items.COUNT = 0 THEN
      p_status := 'NO_ITEMS';
      RETURN;
    END IF;

    FOR i IN 1 .. p_items.COUNT LOOP
      BEGIN
        SELECT price
        INTO v_price
        FROM products
        WHERE id = p_items(i).product_id
          AND stock >= p_items(i).quantity
        FOR UPDATE;
      EXCEPTION
        WHEN NO_DATA_FOUND THEN
          p_status := 'INSUFFICIENT_STOCK';
          RETURN;
      END;

      p_total_amount :=
        p_total_amount + (v_price * p_items(i).quantity);
    END LOOP;

    INSERT INTO orders(
      user_id,
      status,
      total_amount,
      shipping_address,
      payment_method
    )
    VALUES(
      p_user_id,
      'SUCCESS',
      p_total_amount,
      p_shipping_address,
      p_payment_method
    )
    RETURNING id INTO p_order_id;

    FOR i IN 1 .. p_items.COUNT LOOP
      SELECT price
      INTO v_price
      FROM products
      WHERE id = p_items(i).product_id;

      INSERT INTO order_items(
        order_id,
        product_id,
        quantity,
        unit_price
      )
      VALUES(
        p_order_id,
        p_items(i).product_id,
        p_items(i).quantity,
        v_price
      );

      UPDATE products
      SET stock = stock - p_items(i).quantity
      WHERE id = p_items(i).product_id;
    END LOOP;
  END create_order;

  PROCEDURE cancel_order(
    p_order_id IN NUMBER,
    p_status OUT VARCHAR2
  ) IS
    v_status VARCHAR2(30);
  BEGIN
    SELECT status
    INTO v_status
    FROM orders
    WHERE id = p_order_id
    FOR UPDATE;

    IF v_status = 'CANCELLED' THEN
      p_status := 'ALREADY_CANCELLED';
      RETURN;
    END IF;

    UPDATE orders
    SET status = 'CANCELLED'
    WHERE id = p_order_id;

    FOR item IN (
      SELECT product_id, quantity
      FROM order_items
      WHERE order_id = p_order_id
    ) LOOP
      UPDATE products
      SET stock = stock + item.quantity
      WHERE id = item.product_id;
    END LOOP;

    p_status := 'SUCCESS';
  EXCEPTION
    WHEN NO_DATA_FOUND THEN
      p_status := 'ORDER_NOT_FOUND';
  END cancel_order;

  PROCEDURE get_order_details(
    p_order_id IN NUMBER,
    p_order_cursor OUT SYS_REFCURSOR,
    p_items_cursor OUT SYS_REFCURSOR
  ) IS
  BEGIN
    OPEN p_order_cursor FOR
      SELECT id,
             user_id,
             status,
             total_amount,
             shipping_address,
             payment_method,
             created_at
      FROM orders
      WHERE id = p_order_id;

    OPEN p_items_cursor FOR
      SELECT oi.id,
             oi.order_id,
             oi.product_id,
             oi.quantity,
             oi.unit_price,
             p.name AS product_name
      FROM order_items oi
      JOIN products p ON p.id = oi.product_id
      WHERE oi.order_id = p_order_id;
  END get_order_details;
END pkg_orders;
/
