const express = require('express');
const router = express.Router();
const buddyController = require('../controllers/buddyController');

router.get('/list', buddyController.listBuddies);
router.get('/create', buddyController.showCreateForm);
router.post('/store', buddyController.createBuddy);
router.get('/edit/:id', buddyController.showEditForm);
router.post('/update/:id', buddyController.updateBuddy);
router.put('/update/:id', buddyController.updateBuddy);
router.post('/delete/:id', buddyController.deleteBuddy);
router.delete('/delete/:id', buddyController.deleteBuddy);

module.exports = router;