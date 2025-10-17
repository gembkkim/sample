const sql = require("mssql/msnodesqlv8");

const sqlConfig = {
  user: "tester",
  password: "qwer1324",
  database: "testdb",
  server: "localhost",
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
  options: {
    encrypt: true, // for azure
    trustServerCertificate: false, // change to true for local dev / self-signed certs
  },
};

(async () => {
  try {
    // make sure that any items are correctly URL encoded in the connection string
    await sql.connect(sqlConfig);
    const result = await sql.query("select * from users");
    console.log(result);
  } catch (err) {
    // ... error checks
  }
})();
