require('dotenv').config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}))
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/PasswordManager")
    .then(()=> console.log("MongoDb Connected"))
    .catch(err => console.log(err))

const PasswordSchema = new mongoose.Schema({
    site: String,
    username: String,
    password: String
})

const Password = mongoose.model("Password", PasswordSchema)

app.get('/api/passwords', async (req, res) => {
  const passwords = await Password.find({})
  res.json(passwords)
});


app.post('/api/passwords',async (req,res)=>{
    await Password.create(req.body)
    res.json({message: "Password Saved"})
})

app.listen(4000, ()=>{
    console.log("Server Running on Port 4000")
})