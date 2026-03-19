const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/list', categoryController.listCategories);
router.get('/create', categoryController.showCreateForm);
router.post('/store', categoryController.createCategory);
router.post('/delete/:id', categoryController.deleteCategory);
router.delete('/delete/:id', categoryController.deleteCategory);

module.exports = router;