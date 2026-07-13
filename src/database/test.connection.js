import db from "../config/db.js";
try{
const connection = await db.getConnection();
console.log("Database connected successfully!!")
connection.release();
} catch(error){
    console.log(error.message);
}