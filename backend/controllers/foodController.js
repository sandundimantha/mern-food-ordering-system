const Food = require('../models/Food');

// @desc    Fetch all foods
// @route   GET /api/foods?keyword=&category=
// @access  Public
// @desc    Fetch single food
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);
        if (food) {
            res.json(food);
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getFoods = async (req, res) => {
    try {
        const keyword = req.query.keyword ? {
            name: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        } : {};

        // Category filter
        // Expecting category ID if provided
        const categoryFilter = req.query.category ? { categoryId: req.query.category } : {};

        const foods = await Food.find({ ...keyword, ...categoryFilter });
        res.json(foods);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a food
// @route   POST /api/foods
// @access  Private/Admin
const addFood = async (req, res) => {
    const { name, description, price, categoryId, category, image, isAvailable, preparationTime } = req.body;

    try {
        const food = new Food({
            name,
            description,
            price,
            categoryId: categoryId || category, // Support both for now
            image,
            isAvailable,
            preparationTime
        });

        const createdFood = await food.save();
        res.status(201).json(createdFood);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a food
// @route   PUT /api/foods/:id
// @access  Private/Admin
const updateFood = async (req, res) => {
    const { name, description, price, categoryId, image, isAvailable, preparationTime } = req.body;
    try {
        const food = await Food.findById(req.params.id);

        if (food) {
            food.name = name || food.name;
            food.description = description || food.description;
            food.price = price || food.price;
            food.categoryId = categoryId || food.categoryId;
            food.image = image || food.image;
            food.isAvailable = isAvailable !== undefined ? isAvailable : food.isAvailable;
            food.preparationTime = preparationTime || food.preparationTime;

            const updatedFood = await food.save();
            res.json(updatedFood);
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a food
// @route   DELETE /api/foods/:id
// @access  Private/Admin
const deleteFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);
        if (food) {
            await food.deleteOne();
            res.json({ message: 'Food removed' });
        } else {
            res.status(404).json({ message: 'Food not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getFoods, getFoodById, addFood, updateFood, deleteFood };
