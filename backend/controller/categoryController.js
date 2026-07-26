// controller/categoryController.js
import Category from '../model/Category.js';
import { logAdminAction } from '../utils/logger.js';

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.create({ name, description });

    await logAdminAction(req, 'CREATE_CATEGORY', 'Category', {
      categoryId: category._id,
      name: category.name,
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    await logAdminAction(req, 'DELETE_CATEGORY', 'Category', {
      categoryId: req.params.id,
      name: category.name,
    });

    res.status(200).json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};