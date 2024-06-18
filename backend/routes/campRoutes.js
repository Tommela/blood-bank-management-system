import express from "express";
import { Camp } from "../models/campModel.js";
import multer from "multer";
const upload = multer({ dest: 'uploads/' })

const router = express.Router();

// add route for new camp
router.post('/',upload.single('image'), async(req, res) => {
    try {
        if ( !req.body ) { 
            return res.status(400).send({
                message: 'Success, send camp or hospital info'
            });
        }
         //check email format
         const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         if (!regex.test(req.body.email)) {
             return res.status(401).send({
                 message: 'Invalid email format'
             });
         }

         // Check phone number length
         if (req.body.phone.length > 11) {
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
        
        const newCamp = {
            name: req.body.name,
            location: req.body.location,
            description: req.body.description,
            email: req.body.email,
            phone: req.body.phone,
            imageUrl: req.file.path
        };
        const camp = await Camp.create(newCamp);
        return res.status(201).send(camp);
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

// get route for all camps
router.get('/', async(req, res) => {
    try {
        const camps = await Camp.find({});
        return res.status(200).json({
            length: camps.length,
            data: camps
        });
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

// get route for single camp
router.get('/:id', async (req, res)=> {
    try {
        const { id } = req.params;
        const camp = await Camp.findById(id);
        return res.status(200).json(camp);

    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

// put route to update specific camp
router.put('/:id', upload.single('imageUrl'), async (req, res) => {
    try {
        if(!req.body) {
            return res.status(400).send({
              message: 'Success, sending updated camp info'  
            });
        }
        const { id } = req.params;
        const updatedData = req.body;

        //check if image is update or not
        if (req.file) {
            updatedData.imageUrl = req.file.path;
        }

        const getCamp = await Camp.findByIdAndUpdate(id, updatedData);
        if (!getCamp) {
            return res.status(404).json({message : 'Book not found'});
        }
        return res.status(200).send({ message: 'Successful Updating Camp info'})
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletecamp = await Camp.findByIdAndDelete(id);
        if (!deletecamp) {
            return res.status(404).json({ message: 'Camp not found' })
        } 
        return res.status(200).send({ message: ' Delete Camp successful' })
    }
    catch (e) {
        console.log(e.message);
        response.status(500).send({message: e.message})
    }
});

export default router;