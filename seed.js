const mongoose = require('mongoose');
require('dotenv').config();

const roomSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    view: String,
    image: String,
    badge: String
});

const Room = mongoose.model('Room', roomSchema);

const sampleRooms = [
    {
        name: "Forest View Deluxe",
        description: "Wake up to the serene sight of misty pines from your private balcony.",
        price: 15000,
        view: "Forest View",
        image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=1200", // Forest view
        badge: "Mountain View"
    },
    {
        name: "Panoramic Family Suite",
        description: "Spacious luxury designed for families seeking the ultimate retreat.",
        price: 25000,
        view: "Mountain View",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200", // Luxury room
        badge: "Mountain View"
    },
    {
        name: "Standard Cozy Room",
        description: "Elegant and warm rooms perfect for couples or solo travelers.",
        price: 12000,
        view: "Garden Access",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200", // Siri Paye style landscape
        badge: "Mountain View"
    }
];

async function seedDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected for seeding...');
        
        await Room.deleteMany({});
        console.log('Cleared existing rooms.');
        
        await Room.insertMany(sampleRooms);
        console.log('Seeded rooms successfully.');
        
        process.exit();
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
}

seedDB();
