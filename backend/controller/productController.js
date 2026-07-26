import Product from "../model/Product.js";
import { logAdminAction } from '../utils/logger.js';

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 })
        res.status(200).json({ products })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}



export const createProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    
    const savedProduct = await newProduct.save();

    await logAdminAction(req, 'CREATE_PRODUCT', 'Product', {
      productId: savedProduct._id,
      name: savedProduct.name,
      sku: savedProduct.sku,
    });

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const updateProduct = async (req, res) => {
    try {
        const updateProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidator: true }
        )
        if (!updateProduct) {
            return res.status(404).json({ message: ' Product Not  Found' })
        }
        await logAdminAction(req, 'UPDATE_PRODUCT', 'Product', {
            productId: updatedProduct._id,
            updatedFields: req.body,
        });
        res.status(200).json({ updateProduct })
    } catch (error) {
        res.json(400).json({ message: error.message })

    }
}



export const deleteProduct = async (req, res) => {
    try {
        const deleteProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deleteProduct) {
            return res.status(404).json({ message: "product not found" })
        }

        await logAdminAction(req, 'DELETE_PRODUCT', 'Product', {
            productId: req.params.id,
            name: deletedProduct.name,
        });
        res.status(200).json({ message: 'Product deleted successfully' })


    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}