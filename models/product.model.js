import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,"Product name is required"]
    },
    price:{
        type: Number,
        required: [true,"Product price is required"]
    },
    image: {
        type: String
    }
},{timestamps: true});

const Product = new mongoose.model("Product",productSchema);
export default Product;