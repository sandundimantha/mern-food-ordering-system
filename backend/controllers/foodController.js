const Food = require('../models/Food');

// @desc    Fetch all foods
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res) => {
    try {
        const foods = await Food.find({});
        res.json(foods);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a food
// @route   POST /api/foods
// @access  Private/Admin
const addFood = async (req, res) => {
    const { name, description, price, category, image, isAvailable } = req.body;

    try {
        const food = new Food({
            name, description, price, category, image, isAvailable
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
    const { name, description, price, category, image, isAvailable } = req.body;
    try {
        const food = await Food.findById(req.params.id);

        if (food) {
            food.name = name;
            food.description = description;
            food.price = price;
            food.category = category;
            food.image = image;
            food.isAvailable = isAvailable;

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

module.exports = { getFoods, addFood, updateFood, deleteFood };
