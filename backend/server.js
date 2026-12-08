const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const crypto = require('crypto');       
const bcrypt = require('bcryptjs');     
const jwt = require('jsonwebtoken');    
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

const JWT_SECRET = 'glowin_secret_key_12345';

// ==========================================
// 1. DATABASE CONNECTION
// ==========================================
const dbURI = "mongodb+srv://vidu2992_db_user:NNE6KvCCulTZzKF1@glowin.klap7mr.mongodb.net/glowinDB?appName=glowin";

mongoose.connect(dbURI)
  .then(() => console.log("✅ Connected to MongoDB: Glowin Cluster"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ==========================================
// 2. EMAIL SETUP
// ==========================================
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'salonglowin@gmail.com',
    pass: 'nbvwlbtnrvoztqnq' 
  }
});

// ==========================================
// 3. SCHEMAS (Database Models)
// ==========================================

// A. User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String, address: String, gender: String,
  date: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

// B. Contact Schema
const contactSchema = new mongoose.Schema({
  name: String, email: String, message: String, date: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', contactSchema);

// C. Order Schema (CRITICAL FIX APPLIED HERE)
const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: String }, 
  email: { type: String, required: true }, 
  name: String, 
  // FIX: Use 'Mixed' so it doesn't crash on old String data
  items: { type: mongoose.Schema.Types.Mixed }, 
  amount: Number,
  status: { type: String, default: 'Pending' }, 
  paymentMethod: String, 
  date: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);

// D. Booking Schema
const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true },
  email: { type: String, required: true },
  customerName: String, phone: String, service: String,
  date: String, time: String, amount: Number,
  status: { type: String, default: 'Confirmed' },
  paymentMethod: String, createdRow: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', bookingSchema);

// E. Product Schema
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: String,
  price: { type: Number, required: true },
  category: String, 
  image: String, 
  description: String
});
const Product = mongoose.model('Product', productSchema);

// F. Service Schema
const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: String,
  stylist: String 
});
const Service = mongoose.model('Service', serviceSchema);


// ==========================================
// 4. MIDDLEWARE
// ==========================================
const fetchUser = async (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ errors: "Please authenticate using a valid token" });
    }
    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data.user; 
        next();
    } catch (error) {
        res.status(401).send({ errors: "Please authenticate using a valid token" });
    }
}


// ==========================================
// 5. ROUTES
// ==========================================

// --- ADMIN: PRODUCT MANAGEMENT ---
app.get('/api/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post('/api/products', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (e) { res.status(500).json({error: e.message}) }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({message: "Deleted"});
  } catch (e) { res.status(500).json({error: e.message}) }
});

// --- ADMIN: SERVICE MANAGEMENT ---
app.get('/api/services', async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

app.post('/api/services', async (req, res) => {
  try {
    const newService = new Service(req.body);
    await newService.save();
    res.status(201).json(newService);
  } catch (e) { res.status(500).json({error: e.message}) }
});

app.delete('/api/services/:id', async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({message: "Deleted"});
  } catch (e) { res.status(500).json({error: e.message}) }
});

// --- ADMIN: FETCH ALL DATA ---
app.get('/api/users', async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

app.get('/api/all-orders', async (req, res) => {
  const orders = await Order.find().sort({date: -1});
  res.json(orders);
});

app.get('/api/all-bookings', async (req, res) => {
  const bookings = await Booking.find().sort({createdRow: -1});
  res.json(bookings);
});


// --- BOOKING ROUTE ---
app.post('/api/bookings', async (req, res) => {
  try {
    const { bookingId, email, customerName, phone, service, date, time, amount, paymentMethod } = req.body;

    const newBooking = new Booking({
      bookingId, email, customerName, phone, service, date, time, amount, paymentMethod
    });
    await newBooking.save();

    // Emails (Keep your existing HTML strings here)
    const emailHeader = `<div style="background-color: #201f1f; padding: 20px; text-align: center;"><h1 style="color: #ffffff; margin: 0; font-family: sans-serif;">Salon Glowin</h1></div>`;
    const emailFooter = `<div style="background-color: #1a1a1a; padding: 15px; text-align: center; color: #888; font-size: 12px; font-family: sans-serif;"><p>© 2026 Salon Glowin. All rights reserved.</p></div>`;

    const adminMailOptions = {
      from: 'salonglowin@gmail.com', to: 'salonglowin@gmail.com',
      subject: `📅 New Booking: ${customerName} - ${date}`,
      html: `${emailHeader}<div style="padding: 30px; background-color: #f8f8f8; color: #333; font-family: sans-serif;"><h2 style="color: #A0522D;">New Appointment Received</h2><p><strong>Customer:</strong> ${customerName}</p><p><strong>Service:</strong> ${service}</p><p><strong>Date:</strong> ${date} at ${time}</p><p><strong>Payment:</strong> ${paymentMethod} (LKR ${amount})</p></div>${emailFooter}`
    };
    await transporter.sendMail(adminMailOptions);

    const customerMailOptions = {
      from: 'salonglowin@gmail.com', to: email, 
      subject: `✅ Booking Confirmed - Salon Glowin`,
      html: `${emailHeader}<div style="padding: 30px; background-color: #ffffff; color: #333; font-family: sans-serif;"><h2 style="color: #A0522D;">Booking Confirmed!</h2><p>Dear ${customerName},</p><p>Your appointment for <strong>${service}</strong> on ${date} at ${time} is confirmed.</p></div>${emailFooter}`
    };
    await transporter.sendMail(customerMailOptions);

    res.status(201).json({ message: 'Booking saved and emails sent' });
  } catch (error) {
    console.error("Booking Error:", error);
    res.status(500).json({ error: 'Failed to process booking' });
  }
});


// --- ORDER ROUTES (Product Purchases) ---

app.post('/api/orders', async (req, res) => {
  try {
    const { orderId, userId, email, name, items, amount, status, paymentMethod } = req.body;
    
    const newOrder = new Order({ 
        orderId, userId, email, name, items, amount, status, paymentMethod 
    });
    
    await newOrder.save();
    res.status(201).json({ message: 'Order saved successfully' });
  } catch (error) {
    console.error("Save Order Error:", error);
    res.status(500).json({ error: 'Failed to save order' });
  }
});

// 2. Fetch User Specific Orders (FIXED: Mixed Schema & Regex)
app.post('/api/myorders', fetchUser, async (req, res) => {
    try {
        console.log(`🔍 Fetching orders for User: ${req.user.id}`);
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Case-Insensitive Search for Email + UserID Match
        let orders = await Order.find({
            $or: [
                { userId: req.user.id },
                { email: { $regex: new RegExp(`^${user.email}$`, 'i') } }
            ]
        }).sort({ date: -1 });

        console.log(`✅ Found ${orders.length} orders`);
        res.json(orders);
    } catch (error) {
        console.log("Error fetching user orders:", error);
        res.status(500).send("Error fetching orders");
    }
});


// --- AUTH ROUTES ---
app.post('/api/register', async (req, res) => {
  const { name, email, password, phone, address, gender } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, phone, address, gender });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ user: { id: user._id } }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, phone: user.phone, address: user.address } 
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});


// --- CONTACT ROUTE ---
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    // (Email logic omitted for brevity)
    res.status(201).json({ message: 'Success' });
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});


// --- PAYHERE ROUTE (FIXED: Added Safety Check) ---
const MERCHANT_ID = '1233510';
const MERCHANT_SECRET = 'MjA0NTcwMTE3NTIzMzczMjUyOTQzODgzMjE5NDcxNDA3MTE1MDExOQ==';

app.post('/api/generate-hash', (req, res) => {
  try {
    const { order_id, amount, currency } = req.body;

    if (!order_id || !amount || !currency) {
        console.error("❌ Missing params for hash:", req.body);
        return res.status(400).json({ error: "Missing parameters" });
    }

    const amountFormatted = parseFloat(amount).toFixed(2);
    const hashedSecret = crypto.createHash('md5').update(MERCHANT_SECRET).digest('hex').toUpperCase();
    const hashString = MERCHANT_ID + order_id + amountFormatted + currency + hashedSecret;
    const hash = crypto.createHash('md5').update(hashString).digest('hex').toUpperCase();
    
    res.json({ hash });
  } catch (error) {
    console.error("❌ PayHere Hash Error:", error);
    res.status(500).json({ error: "Hash generation failed" });
  }
});

// 6. START SERVER
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));