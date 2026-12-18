const express = require("express");

const app = express();

app.get("/login", (req, res)=>{
    const {email} = req.body
    if(email){
        console.log(email)
        return res.status(200).send(`Welcome ${email}`);
    }
})