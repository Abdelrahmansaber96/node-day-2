const express= require("express");
const multer = require("multer");
const path = require("path");

const app = express(); // web app
app.use(express.urlencoded());
app.use(express.json());
const mongoose = require('mongoose');
const userRoute = require("./Routes/userRoute")
main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/BankDB');

}

app.use(userRoute);
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

const upload = multer({ storage });


app.post("/upload", upload.single("myfile"), (req, res) => {
  res.send("file uploaded");
});


app.use("/uploads", express.static("uploads"));
app.listen(3000,()=>{
    console.log("listening...........");
})