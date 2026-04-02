import express from 'express';
const router = express.Router();
import Person from '../models/person.js';


router.get('/', async (req, res) => {
    try {
        const data = await Person.find({});
        res.status(200).send(data);
    } catch(err) {
        console.log(err);
        res.status(500).send('Error error')
    }
});

router.post('/', async (req, res) => {
    // const data  = req.body;
    // const newPerson = new Person(data);
    // newPerson.save((error, person) => {
    //     if(error){
    //         res.status(500).send('Error Saving person');
    //     }
    //     else {
    //         res.status(200).send(person);
    //     }
    // });

    try {
        const data = req.body;
        const newPerson = await new Person(data).save();
        // const savePerson = await newPerson.save();
        console.log("person saved");
        res.status(200).send({message: 'Person saved successfully', person: newPerson});
    } catch (error) {
        console.log(error);
        res.status(500).send({message: 'Error saving person', error: error.message});
    }

});

router.post('/updatePerson', async (req, res) => {
    try {
        const {_id, data } = req.body;
        const updateP = await Person.findByIdAndUpdate(_id, {"$set": data}, {upsert: true, new: true});
        console.log("person updated");
        res.status(200).send({message: 'Person updated successfully', person: updateP});
    }
    catch (err) {
        console.log(err);
        res.status(500).send({message: 'Error updating person', error: err.message});
    }
});

export default router;
