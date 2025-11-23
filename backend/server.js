const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotEnv = require("dotenv");

const app = express();
app.use(cors);
app.use(express.json());

const productRoutes = require("./routes/productRoutes");

dotEnv.config();

const { PORT, MONGO_URI } = process.env;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Mongoose connect successfully");
  })
  .catch((e) => {
    console.error("ERROR :", +e.message);
    process.exit(1);
  });

//------BASIC ROUTE------

app.get("/", (req, res) => {
  res.send("INVENTORY MANAGEMENT API IS RUNNING (MONGODB).");
  console.log("Hi Hacker, nice to meeting you.");
});

app.use("/api", productRoutes);

app.listen(PORT, () => {
  console.log(`SERVER RUNNING SUCCESSFULLY ON : ${PORT}`);
});
