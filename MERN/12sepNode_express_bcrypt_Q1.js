/*********************code to be  written in the stub*************************/
const express = require("express");
const bcrypt = require("bcrypt");
const app = express();
app.use(express.json());

const users = []; // In-memory storage for users

app.post("/register", async (req, res) => {
 
  try{

  const {username, password} = req.body;

  if(!username || !password) return res.status(400).json({message: "Username and password are required"});

  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);

  users.push(username, hashPassword);


  res.status(201).json({message:"User registered successfully"})
  }catch(err){
    res.status(500).json({message:"Internal Server Error"});
  }

});

module.exports = app;
/***********************code will be provided in stub*******************************/
