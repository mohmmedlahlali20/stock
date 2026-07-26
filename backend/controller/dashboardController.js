// controller/dashboardController.js
import Product from '../model/Product.js';
import Category from '../model/Category.js';
import StockTransaction from '../model/StockTransaction.js';

export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();

    // Calculate total stock value & find items below minimum stock threshold
    const products = await Product.find();
    let totalStockValue = 0;
    let lowStockCount = 0;

    products.forEach((product) => {
      totalStockValue += product.price * product.quantity;
      if (product.quantity <= product.minStockAlert) {
        lowStockCount += 1;
      }
    });

    // Recent 5 transactions
    const recentTransactions = await StockTransaction.find()
      .populate('product', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalProducts,
      totalCategories,
      totalStockValue,
      lowStockCount,
      recentTransactions,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};