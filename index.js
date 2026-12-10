const express =require('express')
const mongoose = require('mongoose');
require('dotenv').config();




const app =express();
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("Connected To MongoDB Atlas")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.port||6427,()=>{
    console.log(`Server is Running on port ${process.env.port||6427}`)
})