import express from 'express';

const router = express.Router(); //create a router instance

router.get('/', (req, res) => {
    res.json({httpMethod: "GET"})
})

router.post('/', (req, res) => {
    res.json({httpMethod: "POST"})
})

router.put('/', (req, res) => {
    res.json({httpMethod: "PUT"})
})

router.delete('/', (req, res) => {
    res.json({httpMethod: "DELETE"})
})

export default router; //export the router to be used in other files