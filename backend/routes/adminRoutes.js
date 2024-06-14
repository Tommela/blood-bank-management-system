import express from "express";
import { Admin } from "../models/adminModel.js";
import multer from "multer";
import bcrypt from "bcrypt";
const upload = multer({ dest: 'uploads/' })

const router = express.Router();

//register route admin
router.post('/', upload.single('image'), async (req, res) => {
    console.log(req.body);
    try {
        if ( !req.body ) { 
            return res.status(400).send({
                message: 'Success, send admin info'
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
        const existEmail = await Admin.findOne({ email: req.body.email });
        if (existEmail) {
            return res.status(409).send({
                message: 'Email is already exit!'
            });
        }
        //check same password or not
        if (req.body.password !== req.body.comfirm) {
            return res.status(401).send({
                message: 'Password should be same'
            });
        }
         // Check password length
         if (req.body.password.length < 8) {
            return res.status(401).send({
                message: 'Password must be at least 8 characters long'
            });
        }

        // Check password strength
        const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!strongRegex.test(req.body.password)) {
            return res.status(401).send({
                message: 'Password must be strong! - at least one uppercase, letter, number & one special character'
            });
        }
        // Check phone number length
        if (req.body.password.length > 11) {
            return res.status(401).send({
                message: 'Wrong Phone Number Length'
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
        const newAdmin = {
            name: req.body.name,
            email: req.body.email,
            password: hash,
            age: req.body.age,
            gender: req.body.gender,
            phone: req.body.phone,
            role: req.body.role,
            imageUrl: req.file.path,
        };
        const admin = await Admin.create(newAdmin);
        return res.status(201).send(admin);
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

//admin login route
router.post('/login', async (req, res) => {
    try {
        if ( !req.body ) {
            return res.status(400).send({
                message: 'Success, sending admin email & password'
            });
        }
        const { email, password} = req.body;
        console.log(email);
        console.log(password);
        const user = await Admin.findOne({email: email})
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

//admin get routes
router.get('/', async (req, res) => {
    try {
        const users = await Admin.find({});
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
