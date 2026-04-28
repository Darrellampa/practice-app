const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const db = require("./src/config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { faker } = require("@faker-js/faker");

const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());

const SECRET = "SECRET_KEY"; 


// HASH PASSWORD

app.post("/user/add-user", async (req, res) => {
  const { users, password1 } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password1, 10);

    const sql = `
      INSERT INTO users (username, password)
      VALUES (?, ?)
    `;

    db.query(sql, [users, hashedPassword], (err) => {
      if (err) return res.json(err);
      res.json({ message: "User registered" });
    });

  } catch (err) {
    res.status(500).json(err);
  }
});


// LOGIN with JWT

app.post("/user/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username=?";

  db.query(sql, [username], async (err, result) => {
    if (err) return res.json(err);

    if (result.length === 0) {
      return res.json({ message: "Invalid credentials" });
    }

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      SECRET,
      { expiresIn: "4h" }
    );

    res.json({
      message: "Login successful",
      token,
    });
  });
});


//  VERIFY TOKEN MIDDLEWARE

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) return res.status(403).json({ message: "No token" });

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });

    req.user = decoded;
    next();
  });
};






// ...........................





app.get("/people", verifyToken, (req, res) => {
  db.query("SELECT * FROM people", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});








app.post("/user/add-person", (req, res) => {
  const { name, lastname, age, work } = req.body;

  const sql = `
    INSERT INTO people (name, lastname, age, work)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, lastname, age, work], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Added successfully" });
  });
});

app.put("/user/update-person/:id", (req, res) => {
  const id = req.params.id;
  const { name, lastname, age, work } = req.body;

  db.query(
    "UPDATE people SET name=?, lastname=?, age=?, work=? WHERE id=?",
    [name, lastname, age, work, id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated successfully" });
    }
  );
});

app.delete("/delete-person/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM people WHERE id=?", [id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Deleted successfully" });
  });
});

app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});



app.get("/search", (req, res) => {
  const { name } = req.query;

  const sql = "SELECT * FROM people WHERE name LIKE ?";
  db.query(sql, [`%${name}%`], (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});





// app.get("/insert-1000", (req, res) => {
//   for (let i = 1; i <= 1000; i++) {
//     db.query(
//       "INSERT INTO people (name, lastname, age, work) VALUES (?, ?, ?, ?)",
//       [
//         faker.person.firstName(),
//         faker.person.lastName(),
//         faker.number.int({ min: 18, max: 60 }),
//         faker.person.jobTitle()
//       ]
//     );
//   }

//   res.send("Inserted 1000 records");
// });
app.get("verify", verifyToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});