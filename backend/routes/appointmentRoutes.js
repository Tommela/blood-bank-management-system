import express from "express";
import { Appointment } from "../models/appointmentModel.js";

const router = express.Router();

//add new appointment code
router.post('/', async (req, res) => {
    try {
        if ( !req.body ) { 
            return res.status(400).send({
                message: 'Success, send appointment info'
            });
        }
       
        const newAppointment = {
            username: req.body.username,
            userId: req.body.userId,
            hospitalId: req.body.hospitalId,
            bloodType: req.body.bloodType,
            comment: req.body.comment,
            type: req.body.type,
            action: req.body.action,
        };
        const appointment = await Appointment.create(newAppointment);
        return res.status(201).send(appointment);
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

// get appointments route
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.find({});
        return res.status(200).json({
            length: appointments.length,
            data: appointments
        });
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

// update appoinments route
router.put('/:id', async (req, res) => {
    try {
        if(!req.body) {
            return res.status(400).send({
              message: 'Success, sending updated appoiment info'  
            });
        }
        const { id } = req.params;
        const updatedData = req.body;

        const getAppointment = await Appointment.findByIdAndUpdate(id, updatedData);
        if (!getAppointment) {
            return res.status(404).json({message : 'Appointment not found'});
        }
        return res.status(200).send({ message: 'Successful Updating Appointment info'})
    } catch (e) {
        console.log(e.message);
        res.status(500).send({message: e.message})
    }
});

export default router;