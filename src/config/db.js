const OracleDB=require('oracledb');
const config = require('./config');
OracleDB.outFormat = OracleDB.OUT_FORMAT_OBJECT;
OracleDB.fetchAsBuffer = [OracleDB.BLOB];
OracleDB.fetchAsString = [OracleDB.CLOB];
const connectDB=async()=>{
OracleDB.createPool({
    user:config.oracle.user,
    password:config.oracle.password,
    connectString:"localhost:1521/XEPDB1"

})
}
module.exports=connectDB