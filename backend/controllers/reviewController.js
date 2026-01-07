const Review = require('../models/Review');
const Food = require('../models/Food');

// @desc    Get reviews for a food
// @route   GET /api/reviews/:foodId
// @access  Public
const getReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ foodId: req.params.foodId }).populate('userId', 'name profileImage');
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a review
// @route   POST /api/reviews/:foodId
// @access  Private
const addReview = async (req, res) => {
    const { rating, comment } = req.body;
    const foodId = req.params.foodId;

    try {
        const food = await Food.findById(foodId);
        if (!food) {
            res.status(404);
            throw new Error('Food not found');
        }

        const alreadyReviewed = await Review.findOne({ userId: req.user._id, foodId });
        if (alreadyReviewed) {
            res.status(400);
            throw new Error('You already reviewed this product');
        }

        const review = await Review.create({
            userId: req.user._id,
            foodId,
            rating: Number(rating),
            comment
        });

        // Update food rating
        const reviews = await Review.find({ foodId });
        food.totalReviews = reviews.length;
        food.rating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

        await food.save();

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private/Admin
const deleteReview = async (req, res) => {
    const review = await Review.findById(req.params.id);

    if (review) {
        // Check if user is owner or admin
        if (review.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(401);
            throw new Error('Not authorized');
        }

        const foodId = review.foodId;
        await review.deleteOne();

        // Recalculate food rating
        const food = await Food.findById(foodId);
        const reviews = await Review.find({ foodId });

        if (reviews.length === 0) {
            food.rating = 0;
            food.totalReviews = 0;
        } else {
            food.totalReviews = reviews.length;
            food.rating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
        }
        await food.save();

        res.json({ message: 'Review removed' });
    } else {
        res.status(404);
        throw new Error('Review not found');
    }
};

module.exports = { getReviews, addReview, deleteReview };
