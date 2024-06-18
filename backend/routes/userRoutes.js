import express from "express";
import { User } from "../models/userModel.js";
import multer from "multer";
import bcrypt from "bcrypt";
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
        //check email format
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(req.body.email)) {
            return res.status(401).send({
                message: 'Invalid email format'
            });
        }
        //check existing email is exist or not
        const existEmail = await User.findOne({ email: req.body.email });
        if (existEmail) {
            return res.status(409).send({
                message: 'Email is already exit!'
            });
        }

        // check under 18 year
        const DOB = new Date(req.body.age);
        const today = new Date();
        const limit = new Date();
        limit.setFullYear(today.getFullYear() - 18);

        if (DOB > limit) {
            return res.status(401).send({
                message: 'You are too young to sign-up'
            });
        }

        // Check phone number length
        if (req.body.phone.length > 11) {
            return res.status(401).send({
                message: 'Wrong Phone Number Length'
            });
        }
        
         // Check password length
         if (req.body.password.length < 8) {
            return res.status(401).send({
                message: 'Password length should be at least 8'
            });
        }

        //check same password or not
        if (req.body.password !== req.body.comfirm) {
            return res.status(401).send({
                message: 'Password should be same'
            });
        }


         // Check password strength
         //  reference this regex from i hate regex
         const strongRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;
         if (!strongRegex.test(req.body.password)) {
             return res.status(401).send({
                 message: 'Password should include at least one uppercase, lowercase number & special character'
             });
         }

        //check image is insert or not
        if (!req.file) {
            return res.status(409).send({
                message: 'You need to upload profile picture'
            });
        }
        // hash password
        const salt = 10;
        const hash = await bcrypt.hash(req.body.password, salt);
        const newUser = {
            name: req.body.name,
            email: req.body.email,
            password: hash,
            age: req.body.age,
            gender: req.body.gender,
            phone: req.body.phone,
            imageUrl: req.file.path,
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
            const validPassword = await bcrypt.compare(password, user.password);
            if(validPassword) {
                return res.status(200).json({user});
            }
            else {
                return res.status(401).send({
                    message: 'Invalid email or password'
                })
            }
        } else {
            return res.status(401).send({
                message: 'Invalid email or password'
            })
        }
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
})

//get all user route
router.get('/', async (req, res) => {
    try {
        const users = await User.find({});
        return res.status(200).json({
            length: users.length,
            data: users
        });
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

export default router;