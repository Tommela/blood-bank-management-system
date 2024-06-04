import express, { response } from "express";
import { PORT, mogoDBURL } from "./config.js";
import mongoose from 'mongoose';
import cors from 'cors'
import userRoutes from "./routes/userRoutes.js";
import campRoutes from "./routes/campRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import bodyParser from "body-parser";


const app = express();
//Middleware for pasrsing req body
app.use(express.json());

//Handling COR policy
app.use(cors())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())
app.use('/uploads', express.static('uploads'))

// Use user routes
app.use('/users', userRoutes);
// Use camp routers
app.use('/camps', campRoutes);
// Use appointment routers
app.use('/appointments', appointmentRoutes);
// Use admin routers
app.use('/admins', adminRoutes);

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