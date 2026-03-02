const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', UserSchema);

const connect = () => mongoose.connect(
    process.env.MONGODB_URI || 'mongodb://localhost:27017/app',
    { serverSelectionTimeoutMS: 5000 }
);

module.exports = { connect, User };
