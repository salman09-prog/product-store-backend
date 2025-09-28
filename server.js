import express from "express";
import dotenv from "dotenv";
import dbConnect from "./lib/connectDB.js";
import productRoutes from "./routes/product.route.js"

dotenv.config();
const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

app.use("/api/products",productRoutes);

app.get("/",(req,res)=>{
    res.send("get request")
    
})

app.listen(PORT,()=>{
    dbConnect();
    console.log(`Server is listening to port ${PORT}`);
})