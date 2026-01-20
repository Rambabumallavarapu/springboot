const express = require("express")
const port    = 1995
const app     =express()
const { pool, connection }= require("./database/db")
app.use(express.json())
app.use(express.urlencoded())
app.get("/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, role, created_at FROM users"
    );

    res.status(200).json({
      message: "Users fetched successfully",
      data: result.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log(req.body); // debug

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const emailCheck = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (emailCheck.rowCount > 0) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    const result = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING id, name, email`,
      [name, email, password]
    );

    res.status(201).json({
      message: "User inserted successfully",
      data: result.rows[0],
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





app.listen(port,()=>{
    console.log(`this is the port number ${port}`)
    connection()
})