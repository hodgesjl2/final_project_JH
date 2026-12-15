
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Dashboard';

// Parse incoming JSON data
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Sample user directory data
let items = [
    {
        id: 1,
        name: 'Alex Johnson',
        email: 'alex@example.com',
        phone: '555-0101',
        city: 'Richmond'
    },
    {
        id: 2,
        name: 'Jordan Smith',
        email: 'jordan@example.com',
        phone: '555-0102',
        city: 'Atlanta'
    },
    {
        id: 3,
        name: 'Taylor Brown',
        email: 'taylor@example.com',
        phone: '555-0103',
        city: 'Chicago'
    }
];

// GET endpoint to retrieve all users
app.get('/api/items', (req, res) => {
    res.json(items);
});

// POST endpoint to add a new user
app.post('/api/items', (req, res) => {
    const { name, email, phone, city } = req.body || {};

    if (![name, email, phone, city].every(
        value => typeof value === 'string' && value.trim()
    )) {
        return res.status(400).json({
            error: 'Please complete all required fields.'
        });
    }

    const newItem = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim()
    };

    items.push(newItem);
    res.status(201).json(newItem);
});

// Return the application name from the environment
app.get('/api/config', (req, res) => {
    res.json({ appName: APP_NAME });
});

// Serve the front-end files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/dashboard_project.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard_project.js'));
});

app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});

// Start the Express server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
