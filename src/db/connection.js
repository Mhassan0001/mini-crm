require("dotenv").config();
let mongoose = require("mongoose");

let uri = process.env.DB_URL;

let db = () => {
  return mongoose.connect(uri);
};

module.exports = db;
