import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config()

const url = process.env.mongoURL;
mongoose.connect(url);
//console.log(url);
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

// process.on('SINGINT', async () => {
//     await mongoose.connection.close();
//     console.log("mongo connection closed");
//     process.exit(0);
// })
export default mongoose;
