import Product from "../model/Product.js";


export const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({createdAt: -1})
        res.status(200).json({products})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}



export const createProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body)
        const saveProduct = await newProduct.save()
        res.status(201).json(saveProduct);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
}



export const updateProduct = async (req, res) => {
    try {
        const updateProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidator: true}
        )
        if(!updateProduct){
            return res.status(404).json({message: ' Product Not  Found'})
        }
        res.status(200).json({updateProduct})
    } catch (error) {
        res.json(400).json({message: error.message})
        
    }
}



export const deleteProduct = async (req, res) => {
    try {
        const deleteProduct = await Product.findByIdAndDelete(req.params.id);
        if(!deleteProduct){
            return res.status(404).json({message:"product not found"})
        }
        res.status(200).json({message: 'Product deleted successfully'})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}