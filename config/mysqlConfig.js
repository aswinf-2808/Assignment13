import mysql from "mysql2";

export const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "Aswin2808@",
    database: "studentdb"

});

db.connect((err) => {

    if(err){
        console.log(err);
    }
    else{
        console.log("MySQL Connected");
    }

});