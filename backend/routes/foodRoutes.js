const express = require('express');
const { getFoods, addFood, updateFood, deleteFood } = require('../controllers/foodController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getFoods).post(protect, admin, addFood);
router.route('/:id').put(protect, admin, updateFood).delete(protect, admin, deleteFood);

module.exports = router;
