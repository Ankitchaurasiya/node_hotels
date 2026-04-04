import express, { Router } from 'express'
import mongoose from './mongo.js';
import bodyParse from 'body-parser';
import personRoutes from './routes/personRoutes.js';
import menuRoutes from './routes/menuItemRoutes.js';

const app = express();
app.use(bodyParse.json());

// import routers
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);


app.get('/', (req, res) => {
    res.send('Server is live');
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("server is running on port " +  `${port}`);
})








