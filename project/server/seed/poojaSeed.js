import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Pooja from '../models/Pooja.js';

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Pooja.deleteMany();

await Pooja.insertMany([
  {
    name: 'Satyanarayan Pooja',
    description: 'Performed to seek blessings from Lord Vishnu for prosperity and well-being.',
    price: 5100,
    duration: '2 hours',
    icon: 'Star',
    image: '/images/satyanarayan.jpg',
  },
  {
    name: 'Griha Pravesh Pooja',
    description: 'Sacred housewarming ceremony to purify the new home.',
    price: 7100,
    duration: '3 hours',
    icon: 'Home',
    image: '/images/griha-pravesh.jpg',
  },
  {
    name: 'Wedding Ceremony',
    description: 'Complete vedic marriage rituals.',
    price: 21000,
    duration: '4 hours',
    icon: 'Users',
    image: '/images/wedding.jpg',
  },
  {
    name: 'Vahana Pooja',
    description: 'Vehicle blessing ceremony.',
    price: 2100,
    duration: '1 hour',
    icon: 'Car',
    image: '/images/vehicle.jpg',
  },
  {
    name: 'Ganesh Pooja',
    description: 'Invoke Lord Ganesha for success.',
    price: 3100,
    duration: '1.5 hours',
    icon: 'Sparkles',
    image: '/images/ganesh.jpg',
  },
  {
    name: 'Diwali Pooja',
    description: 'Festival pooja to welcome Goddess Lakshmi.',
    price: 8100,
    duration: '2.5 hours',
    icon: 'ShoppingCart',
    image: '/images/diwali.jpg',
  },
]);

console.log('✅ Pooja data seeded');
process.exit();
