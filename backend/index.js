import express, { response } from "express";
import { PORT, mogoDBURL } from "./config.js";
import mongoose from 'mongoose';
import cors from 'cors'
import userRoutes from "./routes/userRoutes.js";


const app = express();
//Middleware for pasrsing req body
app.use(express.json());

//Handling COR policy
app.use(cors())

// Use user routes
app.use('/users', userRoutes);

//connect with mongodb
mongoose
    .connect(mogoDBURL)
    .then(() => {
        console.log('1)Connected With database');
        app.listen(PORT, () => {
            console.log(`2)App listing at port ${PORT}`)
        });
    })
    .catch((e) => {
        console.log(e);
    });