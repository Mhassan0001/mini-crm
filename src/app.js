require("dotenv").config();
const express = require("express");
let app = express();
let cookieParser = require("cookie-parser");
app.use(express.json());
app.use(cookieParser());
let routerAuth = require("../src/Routes/authRoutes");
let routerLead = require("../src/Routes/leadRoutes");
let routerAppoint = require("../src/Routes/appointmentRoutes");
let routerDemo = require("../src/Routes/demoRoutes");
app.use("/auth", routerAuth);
app.use("/lead", routerLead);
app.use("/appointment", routerAppoint);
app.use("/demoSubmission", routerDemo);

let db = require("../src/db/connection");
let port = process.env.PORT || 9000;

// *============================================================

app.get("/", (req, res) => {
  res.json({ msg: "Hi From OMG_WEBSITE" });
});

// ?============================================================

db()
  .then(() => {
    app.listen(port, () => {
      console.log("server Connected Successfully.....");
    });
  })
  .catch((error) => {
    console.log(`connection Failed : ${error.message}`);
  });
