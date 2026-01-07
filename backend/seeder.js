const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Food = require('./models/Food');
const Category = require('./models/Category');

dotenv.config();
console.log(`Debug: MONGO_URI is ${process.env.MONGO_URI ? 'Defined' : 'Undefined'}`);
if (process.env.MONGO_URI) {
    console.log(`Debug: Connection String starts with: ${process.env.MONGO_URI.substring(0, 15)}...`);
}
connectDB();

const categories = [
    { name: 'Burgers' },
    { name: 'Kottu' },
    { name: 'Rice' },
    { name: 'Sides' },
    { name: 'Steak' },
    { name: 'Fast Food' },
    { name: 'Drinks' },
    { name: 'Grill' },
    { name: 'Chopsy' }
];

const foods = [
    {
        name: 'Classic Chicken Burger',
        description: 'Juicy chicken patty with cheddar cheese, lettuce, tomato, and our secret sauce.',
        price: 8.99,
        image: '/assets/food_images/burger.png',
        rating: 4.8,
        preparationTime: 15,
        categoryName: 'Burgers'
    },
    {
        name: 'Double Cheese Burger',
        description: 'Two beef patties with extra melted cheese and pickles.',
        price: 10.99,
        image: '/assets/food_images/burger.png',
        rating: 4.9,
        preparationTime: 20,
        categoryName: 'Burgers'
    },
    {
        name: 'Spicy Chicken Kottu',
        description: 'Authentic Sri Lankan kottu roti with spicy chicken curry and vegetables.',
        price: 7.99,
        image: '/assets/food_images/kottu.png',
        rating: 4.7,
        preparationTime: 25,
        categoryName: 'Kottu'
    },
    {
        name: 'Cheese Kottu',
        description: 'Creamy cheese kottu for cheese lovers.',
        price: 8.99,
        image: '/assets/food_images/kottu.png',
        rating: 4.8,
        preparationTime: 25,
        categoryName: 'Kottu'
    },
    {
        name: 'Egg Kottu',
        description: 'Standard kottu with eggs and vegetables.',
        price: 6.99,
        image: '/assets/food_images/kottu.png',
        rating: 4.5,
        preparationTime: 20,
        categoryName: 'Kottu'
    },
    {
        name: 'Chicken Fried Rice',
        description: 'Classic fried rice with grilled chicken chunks.',
        price: 9.99,
        image: '/assets/food_images/fried_rice.png',
        rating: 4.6,
        preparationTime: 20,
        categoryName: 'Rice'
    },
    {
        name: 'Seafood Fried Rice',
        description: 'Fried rice with shrimp, calamari, and fish.',
        price: 11.99,
        image: '/assets/food_images/fried_rice.png',
        rating: 4.7,
        preparationTime: 25,
        categoryName: 'Rice'
    },
    {
        name: 'Vegetable Fried Rice',
        description: 'Healthy fried rice with assorted vegetables.',
        price: 8.49,
        image: '/assets/food_images/fried_rice.png',
        rating: 4.4,
        preparationTime: 20,
        categoryName: 'Rice'
    },
    {
        name: 'Soft Boiled Egg Dish',
        description: 'Two soft boiled eggs seasoned with black pepper.',
        price: 3.99,
        image: '/assets/food_images/boiled_egg.png',
        rating: 4.9,
        preparationTime: 10,
        categoryName: 'Sides'
    },
    {
        name: 'Grilled Ribeye Steak',
        description: 'Premium ribeye steak grilled to perfection with sides.',
        price: 24.99,
        image: '/assets/food_images/steak.png',
        rating: 4.9,
        preparationTime: 30,
        categoryName: 'Steak'
    },
    {
        name: 'Pepper Steak',
        description: 'Juicy steak topped with creamy black pepper sauce.',
        price: 22.99,
        image: '/assets/food_images/steak.png',
        rating: 4.8,
        preparationTime: 30,
        categoryName: 'Steak'
    },
    {
        name: 'Classic Hotdog',
        description: 'American style hotdog with mustard and ketchup.',
        price: 5.99,
        image: '/assets/food_images/hotdog.png',
        rating: 4.5,
        preparationTime: 10,
        categoryName: 'Fast Food'
    },
    {
        name: 'Chili Cheese Dog',
        description: 'Hotdog topped with spicy chili and melted cheese.',
        price: 6.99,
        image: '/assets/food_images/hotdog.png',
        rating: 4.7,
        preparationTime: 12,
        categoryName: 'Fast Food'
    },
    {
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed orange juice with ice.',
        price: 4.49,
        image: '/assets/food_images/juice.png',
        rating: 4.8,
        preparationTime: 5,
        categoryName: 'Drinks'
    },
    {
        name: 'Mixed Fruit Juice',
        description: 'A blend of seasonal tropical fruits.',
        price: 5.49,
        image: '/assets/food_images/juice.png',
        rating: 4.9,
        preparationTime: 5,
        categoryName: 'Drinks'
    },
    {
        name: 'Mixed Grill Platter',
        description: 'Assortment of grilled meats including chicken, sausage, and steak.',
        price: 29.99,
        image: '/assets/food_images/mixed_grill.png',
        rating: 5.0,
        preparationTime: 40,
        categoryName: 'Grill'
    },
    {
        name: 'BBQ Feast',
        description: 'Large platter of BBQ ribs, chicken wings, and sides.',
        price: 27.99,
        image: '/assets/food_images/mixed_grill.png',
        rating: 4.9,
        preparationTime: 35,
        categoryName: 'Grill'
    },
    {
        name: 'Chicken Chopsy',
        description: 'Chinese style chicken chopsy with vegetables and crispy noodles.',
        price: 12.99,
        image: '/assets/food_images/chopsy.png',
        rating: 4.6,
        preparationTime: 25,
        categoryName: 'Chopsy'
    },
    {
        name: 'Pork Chopsy',
        description: 'Savory pork chopsy with thick gravy and noodles.',
        price: 13.99,
        image: '/assets/food_images/chopsy.png',
        rating: 4.7,
        preparationTime: 25,
        categoryName: 'Chopsy'
    },
    {
        name: 'Seafood Chopsy',
        description: 'Chopsy with shrimp, cuttlefish, and fish fillet.',
        price: 14.99,
        image: '/assets/food_images/chopsy.png',
        rating: 4.8,
        preparationTime: 25,
        categoryName: 'Chopsy'
    }
];

const importData = async () => {
    try {
        await Food.deleteMany();
        await Category.deleteMany();

        console.log('Data Destroyed...');

        const createdCategories = await Category.insertMany(categories);

        // Map category names to IDs
        const categoryMap = {};
        createdCategories.forEach(cat => {
            categoryMap[cat.name] = cat._id;
        });

        const sampleFoods = foods.map(food => {
            return {
                ...food,
                categoryId: categoryMap[food.categoryName]
            };
        });

        await Food.insertMany(sampleFoods);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Food.deleteMany();
        await Category.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
