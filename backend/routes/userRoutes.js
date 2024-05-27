import express from "express";
import { User } from "../models/userModel.js";
import multer from "multer";
const upload = multer({ dest: 'uploads/' })

const router = express.Router();

//user register route
router.post('/', upload.single('image'), async (req, res) => {
    console.log(req.body);
    try {
        if ( !req.body ) { 
            return res.status(400).send({
                message: 'Success, send user info'
            });
        }
        const newUser = {
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            imageUrl: req.file.path
        };
        const user = await User.create(newUser);
        return res.status(201).send(user);
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

//user login route
router.post('/login', async (req, res) => {
    try {
        if ( !req.body ) {
            return res.status(400).send({
                message: 'Success, sending user email & password'
            });
        }
        const { email, password} = req.body;
        console.log(email);
        console.log(password);
        const user = await User.findOne({email: email})
        console.log(user);
        if(user) {
            if(user.password == password) {
                return res.status(200).json({user});
            }
        }
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
})

export default router;