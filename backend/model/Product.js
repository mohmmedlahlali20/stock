import mongoose from "mongoose";




const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true
        },
        sku:{
            type: String,
            required: [true, 'SKU/Barcode is required'],
            unique: true,
            trim: true
        },
        category: {
            type: String,
            required: [true, 'Quantity is required'],
        },
        quantity:{
            type: Number,
            required: [true, 'Quantity is required'],
            min: [0, 'Quantity cannot be negative'],
            default: 0,
        },
        price:{
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative']
        },
        minStockAlert : {
            type: Number,
            default: 5
        },
        
    },{
            timestamps: true
        }
)

const Product = mongoose.model('Product', productSchema);

export default Product;