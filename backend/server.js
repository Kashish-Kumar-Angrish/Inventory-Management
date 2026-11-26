import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import userRouter from './routes/userRoute.js';


const app = express();

connectDB();

//middleware
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//Routes
app.use('/api/user', userRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});