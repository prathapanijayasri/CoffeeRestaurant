console.log("🔥 THIS SERVER FILE IS RUNNING 🔥");

const express = require("express");
const app = express();
app.get("/test", (req, res) => {
  res.send("TEST ROUTE WORKING 💥");
});
