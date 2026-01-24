const express = require('express')
 const routes = require("./routes")
const app = express();
require("dotenv").config();

const mongoose = require("mongoose")
const cors = require('cors');
const cookieParser = require("cookie-parser");
const db_path = process.env.DB_PATH;
const port = process.env.PORT;
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials:true
}
));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("Backend is running...");
});

app.use("/api",routes)
mongoose.connect(db_path).then(() => {
  app.listen(port, () => {
    console.log(`connected to server at http://localhost:${port}`)
  })
}).catch(err => {
  console.log("server is not connected", err)
});
