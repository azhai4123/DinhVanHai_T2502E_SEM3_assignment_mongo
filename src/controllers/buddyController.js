const buddyService = require('../services/buddyService');
const categoryService = require('../services/categoryService');

exports.listBuddies = async (req, res, next) => {
  try {
    const buddies = await buddyService.findAllBuddies();
    res.render('admin/buddy/list', { buddies, pageTitle: 'Danh sách Thú cưng' });
  } catch (error) {
    next(error);
  }
};

exports.showCreateForm = async (req, res, next) => {
  try {
    const categories = await categoryService.findAllCategories();
    res.render('admin/buddy/create', { categories, pageTitle: 'Thêm Thú cưng' });
  } catch (error) {
    next(error);
  }
};

exports.createBuddy = async (req, res, next) => {
  try {
    await buddyService.createBuddy(req.body);
    res.redirect('/admin/buddy/list');
  } catch (error) {
    next(error);
  }
};

exports.showEditForm = async (req, res, next) => {
  try {
    const buddy = await buddyService.findBuddyById(req.params.id);
    const categories = await categoryService.findAllCategories();
    res.render('admin/buddy/edit', { buddy, categories, pageTitle: 'Chỉnh sửa Thú cưng' });
  } catch (error) {
    next(error);
  }
};

exports.updateBuddy = async (req, res, next) => {
  try {
    await buddyService.updateBuddy(req.params.id, req.body);
    res.redirect('/admin/buddy/list');
  } catch (error) {
    next(error);
  }
};

exports.deleteBuddy = async (req, res, next) => {
  try {
    await buddyService.deleteBuddy(req.params.id);
    res.redirect('/admin/buddy/list');
  } catch (error) {
    next(error);
  }
};