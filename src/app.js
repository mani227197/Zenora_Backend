const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const meRoutes = require('./routes/me.routes');
const habitsRoutes = require('./routes/habits.routes');
const locationsRoutes = require('./routes/locations.routes');
const obligationsRoutes = require('./routes/obligations.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Nudge and Remind API is running' });
});

app.use('/auth', authRoutes);
app.use('/me', meRoutes);
app.use('/habits', habitsRoutes);
app.use('/locations', locationsRoutes);
app.use('/obligations', obligationsRoutes);
app.use('/dashboard', dashboardRoutes);

module.exports = app;