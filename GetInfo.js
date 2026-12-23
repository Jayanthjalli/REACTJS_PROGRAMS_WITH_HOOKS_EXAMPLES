import { useEffect, useState } from "react";
import { getAllStudents } from "./Myinfo";

function GetInfo() {

    const [students, setStudents] = useState([]);

    useEffect(() => {

        getAllStudents()
            .then(response => {
                setStudents(response.data);
            })
            .catch(error => {
                console.log("Error:", error);
            });

    }, []);

    return (
        <div>
            <h2>Student Information</h2>

            {students.map(student => (
                <div key={student.sid}>
                    <h3>ID: {student.sid}</h3>
                    <h3>Name: {student.name}</h3>
                    <h3>Marks: {student.total_marks}</h3>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default GetInfo;