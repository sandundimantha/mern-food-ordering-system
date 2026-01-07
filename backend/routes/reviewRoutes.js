const express = require('express');
const { getReviews, addReview, deleteReview } = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/:foodId').get(getReviews).post(protect, addReview);
router.route('/item/:id').delete(protect, deleteReview);

module.exports = router;
