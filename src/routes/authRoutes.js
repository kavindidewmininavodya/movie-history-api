import express from "express";
import { register } from "../controller/authcontroller.js"; //import the register function from the authcontroller file

const router = express.Router(); //create a router instance

router.post("/register", register); //define a route for user registration, the register function will handle the logic for this route


export default router; //export the router to be used in other files