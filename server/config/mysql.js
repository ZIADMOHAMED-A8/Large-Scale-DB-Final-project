const mysql = require("mysql2/promise");

async function test() {
  try {

    const connection = await mysql.createConnection({
      host: "127.0.0.1",
      user: "root",
      password: "root123",
      database: "analytics_project",
    });

    console.log("✅ MYSQL CONNECTED");

    const [rows] = await connection.query(
      "SELECT * FROM users"
    );

    console.log(rows);

  } catch (err) {

    console.log("❌ CONNECTION FAILED");
    console.log(err);

  }
}

test();