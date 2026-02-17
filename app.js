const express = require('express');
const app = express();
const port = 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');

// Middleware to serve static files
app.use(express.static('public'));

// Custom middleware to check working hours
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  // Monday to Friday (1-5), 9 to 17
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send('<h1>Sorry, the website is only available during working hours (Monday to Friday, 9 AM to 5 PM).</h1>');
  }
};

// Apply middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});