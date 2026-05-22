import { db } from "../config/mysqlConfig.js";


// CREATE
export const addStudent = (req,res) => {

    const {name, age, course, city} = req.body;

    const sql =
    "INSERT INTO students(name,age,course,city) VALUES(?,?,?,?)";

    db.query(sql,[name,age,course,city], (err,result)=>{

        if(err) throw err;

        res.send("Student Added Successfully");

    });

};


// READ
export const getStudents = (req,res) => {

    const sql = "SELECT * FROM students";

    db.query(sql,(err,result)=>{

        if(err) throw err;

        res.send(result);

    });

};


// UPDATE
export const updateStudent = (req,res) => {

    const {name, age, course, city} = req.body;

    const sql =
    "UPDATE students SET name=?, age=?, course=?, city=? WHERE id=?";

    db.query(
        sql,
        [name,age,course,city,req.params.id],
        (err,result)=>{

            if(err) throw err;

            res.send("Student Updated Successfully");

        }
    );

};


// DELETE
export const deleteStudent = (req,res) => {

    const sql = "DELETE FROM students WHERE id=?";

    db.query(sql,[req.params.id], (err,result)=>{

        if(err) throw err;

        res.send("Student Deleted Successfully");

    });

};