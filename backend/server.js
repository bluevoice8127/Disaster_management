// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.get('/', (req, res) => {
//   res.json({ message: 'Backend server is running!' });
// });

// app.get('/api/health', (req, res) => {
//   res.json({ status: 'OK', message: 'Server is healthy' });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

// // backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const DisasterTip = require('./models/DisasterTip'); // Import the Model

// Load environment variables from .env file
dotenv.config();

const app = express();

// --- Middleware ---
// Enable All CORS Requests (Crucial for frontend/backend communication)
app.use(cors());
// Body parser for JSON data
app.use(express.json());

// --- Database Connection ---
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000; // Use port 5000 as planned

// --- Routes ---
app.use('/api/auth', require('./routes/auth'));

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch(err => console.log('MongoDB Connection Error:', err));


// --- API Routes ---

// @route   GET /api/tips
// @desc    Get all disaster awareness tips
// @access  Public
app.get('/api/tips', async (req, res) => {
    try {
        const tips = await DisasterTip.find().sort({ createdAt: -1 });
        res.json(tips);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// --- Server Listener ---
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

// *** NOTE: You must manually insert some data into your MongoDB database
// before running the frontend to see content! ***

// backend/server.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/disaster_db')
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));