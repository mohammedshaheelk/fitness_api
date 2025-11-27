const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const classRoutes = require("./routes/classRoutes");
const memberRoutes = require("./routes/memberRoutes");

const app = express();
app.use(express.json());

app.use("/classes", classRoutes);
app.use("/members", memberRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
