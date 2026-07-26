// controller/transactionController.js
import StockTransaction from '../model/StockTransaction.js';
import Product from '../model/Product.js';

export const createTransaction = async (req, res) => {
  try {
    const { productId, type, quantity, note } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (type === 'OUT' && product.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock available' });
    }

    // Adjust product quantity
    if (type === 'IN') {
      product.quantity += Number(quantity);
    } else if (type === 'OUT') {
      product.quantity -= Number(quantity);
    }

    await product.save();

    // Create transaction record
    const transaction = await StockTransaction.create({
      product: productId,
      user: req.user._id,
      type,
      quantity,
      note,
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const transactions = await StockTransaction.find()
      .populate('product', 'name sku')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};