const categoryService = require('../services/categoryService');

exports.listCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.findAllCategories();
    res.render('admin/category/list', { categories, pageTitle: 'Danh sách Danh mục' });
  } catch (error) {
    next(error);
  }
};

exports.showCreateForm = async (req, res, next) => {
  try {
    res.render('admin/category/create', { pageTitle: 'Thêm Danh mục' });
  } catch (error) {
    next(error);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    await categoryService.createCategory(req.body);
    res.redirect('/admin/category/list');
  } catch (error) {
    next(error);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    await categoryService.deleteCategory(req.params.id);
    res.redirect('/admin/category/list');
  } catch (error) {
    next(error);
  }
};