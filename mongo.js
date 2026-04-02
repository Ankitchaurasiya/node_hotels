import mongoose from 'mongoose';

const url = 'mongodb://localhost:27017/local';
mongoose.connect(url);

const db = mongoose.connection;
db.on('error', (err) => {
    console.log('Error connecting to MongoDB', err);
})
db.on('connected', () => {
    console.log('Connected to MongoDB');
})
db.on('disconnected', () => {
    console.log('Disconnected from MongoDB');
})

export default mongoose;
