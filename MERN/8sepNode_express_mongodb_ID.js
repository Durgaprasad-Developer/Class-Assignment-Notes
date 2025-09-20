const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

/** Do not change the connection string below */
mongoose.connect("mongodb://localhost:27017/myApp", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
/** connection ends */

const User = mongoose.model(
  "User",
  new mongoose.Schema({
    name: { type: String },
    email: { type: String },
  })
);

// Your code goes here

app.get("/users/:id", async(req, res)=> {
  try{
  const userId = req.params.id;
  if(!userId){
    return res.status(404)
  }
  const result = await User.findById(userId)
  res.status(200).send(result)
  }catch(err){
    res.status(500).send({message:"Internal server error"});
  }

})

module.exports = { app, User };
