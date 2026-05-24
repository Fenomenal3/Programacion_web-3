import mysql from "mysql2/promise";


const connection = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "practica2w3"
});

export default connection;