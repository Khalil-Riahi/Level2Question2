// // const express = require('express');
// // const authRoutes = require('./routes/authRoutes');
// // // const cookieParser = require('cookie-parser');
// // // const path = require('path');

// // const router = express.Router();

// // const authController = require('./controllers/authController');




// // // const cartRoutes = require('./routes/cartRoutes');

// // const app = express();

// // app.use(express.json());

// // // app.use(express.static(path.join(__dirname, 'public')));




// // // Signup route
// // router.post('/api', authRoutes);

// // module.exports = app;


// const express = require('express');
// const authRoutes = require('./routes/authRoutes');
// const childRoutes = require('./routes/childRoutes');


// const app = express();

// app.use(express.json());

// // connect routes
// app.use('/api', authRoutes);
// app.use('/api', childRoutes);


// module.exports = app;

const express = require('express');
const path = require('path');
const Child = require('./models/Child');


const authRoutes = require('./routes/authRoutes');
const childRoutes = require('./routes/childRoutes');

const app = express();

// =====================
// MIDDLEWARE
// =====================

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form submissions

// =====================
// VIEW ENGINE SETUP
// =====================

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// =====================
// STATIC FILES
// =====================

app.use(express.static(path.join(__dirname, 'public')));

// =====================
// ROUTES
// =====================

// Render basic homepage
app.get('/', (req, res) => {
  res.render('index');
});
app.get('/signup', (req, res) => {
  res.render('signup');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/children/:familyId', async (req, res) => {
  const Child = require('./models/Child');

  const children = await Child.find({ status: "available" });

  res.render('children', {
    children,
    familyId: req.params.familyId
  });
});


// API routes
app.use('/api', authRoutes);
app.use('/api', childRoutes);
// Show Add Child Page
app.get('/admin/add-child', (req, res) => {
  res.render('addChild');
});

// Handle Add Child Form
app.post('/admin/add-child', async (req, res) => {
  try {
    const { name, age, gender, medicalNeeds, personality } = req.body;

    await Child.create({
      name,
      age,
      gender,
      medicalNeeds,
      personality
    });

    res.redirect('/admin/add-child');

  } catch (error) {
    console.error(error);
    res.send("Error adding child");
  }
});


module.exports = app;
