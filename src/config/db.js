import { PrismaClient } from "@prisma/client";

//Create Prisma database connection object

 const prisma = new PrismaClient({
    //Check if app is running in development mode
    log: process.env.NODE_ENV == "development" 
    //If development → show queries, errors, and warnings
    ? ["query", "error", "warn"] 
    //If production → only show errors
    : ["error"]
 });

 const connectDB = async() => {
    try{
        //Connect to database
        await prisma.$connect()
        console.log("DB connected via Prisma");
    }catch(error){
       console.error(`Database connection error: ${error.message} `);
       //Stop server if database fails
       process.exit(1);
    }
 }

 const disconnectDB = async () => {
    await prisma.$disconnect();
 }

 export{ prisma, connectDB, disconnectDB};