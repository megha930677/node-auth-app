const express = require('express');
const app = express();
const userRoutes = require('./routes/routes');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.use('/api/users', userRoutes);

module.exports = app;
