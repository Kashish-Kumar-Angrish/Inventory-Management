import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    productName: {
        type: String,
        required: [true, "Please enter product name"],
        trim: true,
    },
    category: {
        type: String,
        enum: ["electronics", "grocery", "clothing", "stationery"],
        required: [true, "Please enter product category"]
    },
    price:  {
        type: Number,
        required: [true, "Please enter product price"],
    },
    quantity: {
        type: Number,
        required: [true, "Please enter product quantity"],
        min: 0
    },
    sku: {
        type: String,
        required: true,
        trim: true
    },
    color: {
        type: String,
        default: "violet"
    }

},{
    timestamps: true,
})

const productModel = mongoose.model("Product", productSchema);
export default productModel;