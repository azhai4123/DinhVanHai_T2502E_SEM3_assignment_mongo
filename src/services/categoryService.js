const Category = require('../models/Category');

exports.findAllCategories = async () => {
  return await Category.find();
};

exports.createCategory = async (categoryData) => {
  const category = new Category(categoryData);
  return await category.save();
};

exports.deleteCategory = async (id) => {
  return await Category.findByIdAndDelete(id);
};