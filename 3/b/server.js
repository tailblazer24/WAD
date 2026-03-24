const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/userDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const User = mongoose.model('User', {
    username: String,
    password: String
});

// 1. Register API
app.post('/register', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("User Registered");
});

// 2. Login API
app.post('/login', async (req, res) => {
    const user = await User.findOne(req.body);

    if (user) {
        res.send("Login Successful");
    } else {
        res.send("Invalid Credentials");
    }
});

// 3. Show Users API
app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// 4. Delete User (CRUD completeness)
app.delete('/user/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.send("User Deleted");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});