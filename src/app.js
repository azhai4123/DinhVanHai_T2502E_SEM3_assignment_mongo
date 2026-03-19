const express = require('express');
const path = require('path');
const cors = require('cors');
const morgan = require('morgan');
const methodOverride = require('method-override');
const connectDB = require('./config/database');
const categoryRoutes = require('./routes/categoryRoutes');
const buddyRoutes = require('./routes/buddyRoutes');

const app = express();

// Connect to Database
connectDB();

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static Files
app.use(express.static(path.join(__dirname, '../public')));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(methodOverride('_method'));
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

// Routes
app.use('/admin/category', categoryRoutes);
app.use('/admin/buddy', buddyRoutes);

// Home Route
app.get('/', (req, res) => {
  res.redirect('/admin/buddy/list');
});

// Error Handler
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

module.exports = app;