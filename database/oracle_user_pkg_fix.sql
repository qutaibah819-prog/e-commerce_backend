SELECT SYS_CONTEXT('USERENV', 'CURRENT_SCHEMA') AS current_schema
FROM dual;

CREATE OR REPLACE PACKAGE USER_PKG AS
  PROCEDURE create_user(
    p_username IN VARCHAR2,
    p_email IN VARCHAR2,
    p_password_hash IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_role IN VARCHAR2,
    p_id OUT NUMBER
  );

  PROCEDURE create_admin(
    p_username IN VARCHAR2,
    p_email IN VARCHAR2,
    p_password_hash IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_role IN VARCHAR2,
    p_passkey IN VARCHAR2,
    p_id OUT NUMBER
  );

  PROCEDURE update_user(
    p_user_id IN NUMBER,
    p_username IN VARCHAR2,
    p_phone IN VARCHAR2
  );

  PROCEDURE get_user_by_id(
    p_user_id IN NUMBER,
    p_username OUT VARCHAR2,
    p_email OUT VARCHAR2,
    p_role OUT VARCHAR2,
    p_phone OUT VARCHAR2,
    p_created_at OUT TIMESTAMP
  );
END USER_PKG;
/

CREATE OR REPLACE PACKAGE BODY USER_PKG AS
  PROCEDURE create_user(
    p_username IN VARCHAR2,
    p_email IN VARCHAR2,
    p_password_hash IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_role IN VARCHAR2,
    p_id OUT NUMBER
  ) IS
  BEGIN
    INSERT INTO users (
      name,
      email,
      passwordhash,
      phone,
      role
    )
    VALUES (
      p_username,
      p_email,
      p_password_hash,
      p_phone,
      COALESCE(p_role, 'user')
    )
    RETURNING id INTO p_id;
  END create_user;

  PROCEDURE create_admin(
    p_username IN VARCHAR2,
    p_email IN VARCHAR2,
    p_password_hash IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_role IN VARCHAR2,
    p_passkey IN VARCHAR2,
    p_id OUT NUMBER
  ) IS
  BEGIN
    INSERT INTO users (
      name,
      email,
      passwordhash,
      phone,
      role,
      passkey
    )
    VALUES (
      p_username,
      p_email,
      p_password_hash,
      p_phone,
      COALESCE(p_role, 'admin'),
      p_passkey
    )
    RETURNING id INTO p_id;
  END create_admin;

  PROCEDURE update_user(
    p_user_id IN NUMBER,
    p_username IN VARCHAR2,
    p_phone IN VARCHAR2
  ) IS
  BEGIN
    UPDATE users
    SET name = COALESCE(p_username, name),
        phone = COALESCE(p_phone, phone)
    WHERE id = p_user_id;
  END update_user;

  PROCEDURE get_user_by_id(
    p_user_id IN NUMBER,
    p_username OUT VARCHAR2,
    p_email OUT VARCHAR2,
    p_role OUT VARCHAR2,
    p_phone OUT VARCHAR2,
    p_created_at OUT TIMESTAMP
  ) IS
  BEGIN
    SELECT name,
           email,
           role,
           phone,
           created_at
    INTO p_username,
         p_email,
         p_role,
         p_phone,
         p_created_at
    FROM users
    WHERE id = p_user_id;
  EXCEPTION
    WHEN NO_DATA_FOUND THEN
      p_username := NULL;
      p_email := NULL;
      p_role := NULL;
      p_phone := NULL;
      p_created_at := NULL;
  END get_user_by_id;
END USER_PKG;
/

SELECT object_name,
       object_type,
       status
FROM user_objects
WHERE object_name = 'USER_PKG'
ORDER BY object_type;

SELECT line,
       position,
       text
FROM user_errors
WHERE name = 'USER_PKG'
ORDER BY type, line, position;
