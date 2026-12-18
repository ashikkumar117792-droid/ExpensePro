const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();


const cors = require("cors");
app.use(cors());
app.use(express.json());


const port = process.env.PORT || 5000;
const url = process.env.MONGO_URI;
const Transaction = require("./models/Transaction.js");
mongoose.connect(url)
.then(()=>{
    console.log("MongoDb Conncected Successfully");

    app.listen(port,()=>{
        console.log(`Server listing on port ${port}`);
    });
})
.catch((error)=>{
    console.log(error);
})

app.get("/",(req,res)=>{
   res.send("Hello root user");
});

app.get("/transactions", async(req,res)=>{
    try{
        const transactions = await Transaction.find();
        res.status(200).json(transactions);
    }catch(error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});


app.post("/transactions", async(req,res)=>{
    try {
        const createData = await Transaction.create(req.body);
        res.status(201).json(createData);
    }catch(error) {
        res.status(400).json({ message: "Invalid transaction data",error: error.message });
    }
});

app.delete("/transactions/:id", async(req,res)=>{
    try{
        const delTrans = await Transaction.findByIdAndDelete(req.params.id);
        if(!delTrans){
            return res.status(404).json({message: "Not found data"});
        }
        res.status(200).json({message: "Deleted Successfully"});

    }catch(error){
        res.status(500).json({ message: "Internal Server Error", error: error.message});
    }

});

app.put("/transactions/:id", async(req,res)=>{
    try{
        const updateData = await Transaction.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
        if(!updateData){
            return res.status(404).json({message: "Transaction not Found"});
        }
        res.status(200).json({ message: "Successfully updated", data: updateData});

    }catch(error){
        res.status(500).json({ message: "Internal Server Error", error: error.message});
    }

});
