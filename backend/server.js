import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from './models/User.js';
import { Meeting } from './models/Meeting.js';
import { verifyToken } from './authMiddleware.js';

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'YOUR_JWT_SUPER_SECRET_KEY';

// Connect securely to your MongoDB Atlas cloud database cluster
mongoose.connect('mongodb+srv://phaneeshgbhat_db_user:vxXfOYIQ42kxeTGX@cluster0.iwqeuow.mongodb.net/meetingScheduler?appName=Cluster0')
  .then(() => console.log('✅ Connected safely to MongoDB Atlas'))
  .catch(err => console.error(err));

// 🔐 AUTHENTICATION ENDPOINTS

// 1. Sign Up Route (Hasing Password with bcrypt)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ error: 'Email already registered.' });

    // Securely hash the password string before database commit
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Login Route (Verifying Hash and Generating JWT token)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials.' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials.' });

    // Generate a 1-day signature web token
    const token = jwt.sign({ id: user._id, name: user.name }, JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ token, user: { name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📅 PROTECTED MEETINGS ENDPOINTS (Using verifyToken middleware)

// 3. Create a Meeting
app.post('/api/meetings', verifyToken, async (req, res) => {
  try {
    const { title, date, time, description } = req.body;
    const meeting = new Meeting({
      userId: req.user.id, // Derived safely out of decoded token
      title,
      date,
      time,
      description
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Fetch User Specific Meetings Only
app.get('/api/meetings', verifyToken, async (req, res) => {
  try {
    const meetings = await Meeting.find({ userId: req.user.id });
    res.json(meetings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Delete a Meeting
app.delete('/api/meetings/:id', verifyToken, async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found or unauthorized.' });
    }
    
    res.json({ message: 'Meeting deleted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('🚀 Backend engine listening on port 5000'));