let collection = require("../Model/authModel");
let bcrypt = require("bcrypt");
require("dotenv").config();
let jwt = require("jsonwebtoken");

let createUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    let salt = await bcrypt.genSalt(10);
    let hash = await bcrypt.hash(password, salt);
    let data = await collection.create({
      name,
      email,
      password: hash,
      role: "user",
    });

    let token = jwt.sign(
      {
        _id: data.id,
        email: data.email,
        role: data.role,
      },
      process.env.JWT_KEY
    );

    res.setHeader("Authorization", `Bearer ${token}`);
    res.status(201).json({ msg: "User created successfully", data, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *============================================================

let createAdmin = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    let salt = await bcrypt.genSalt(10);
    let hash = await bcrypt.hash(password, salt);
    let data = await collection.create({
      name,
      email,
      password: hash,
      role: "admin",
    });

    let token = jwt.sign(
      {
        _id: data.id,
        email: data.email,
        role: data.role,
      },
      process.env.JWT_KEY
    );
    res.setHeader("Authorization", `Bearer ${token}`);
    res.status(201).json({ msg: "Admin created successfully", data, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *============================================================

let login = async (req, res) => {
  try {
    let user = await collection.findOne({ email: req.body.email });

    if (!user) {
      return res.status(401).json({ msg: "user Not Found" });
    }

    bcrypt.compare(req.body.password, user.password, (err, result) => {
      if (err) {
        return res.status(500).json({ err: err.message });
      }

      if (!result) {
        return res.status(401).json({ msg: "password Invalid" });
      }

      let token = jwt.sign(
        {
          email: user.email,
          userId: user._id,
          role: user.role,
        },
        process.env.JWT_KEY
      );

      res.setHeader("Authorization", `Bearer ${token}`);
      res.status(200).json({ msg: "login successfully", user, token });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *============================================================

let logout = (req, res) => {
  try {
    res.status(200).json({ msg: "Logout successful" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// *============================================================

module.exports = { createUser, login, createAdmin, logout };
