/*********************code to be  written in the stub*************************/
const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

/**
 * Rate-limiting middleware for Express
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */

/************************learner code ************************/
// Here goes the learner's code
const limiter = rateLimit({
  // Configure the rate limiting middleware
  windowMs: 15* 60 * 1000,
  max: 100,
  message:{
    status:429
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply the rate limiting middleware to all requests
app.use(limiter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

module.exports = app;
/***********************code will be provided in stub*******************************/
