import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { save } from "./Myinfo.js";

function PostData() {
const navigate = useNavigate();
    const [stud, setStud] = useState({
        name: '',
        total_marks: 0
    });

    const handle = (e) => {

        setStud({
            ...stud,
            [e.target.name]: e.target.name === "total_marks"
                ? Number(e.target.value)
                : e.target.value
        });

    };

   const hand = async () => {
        navigate("/getstudents");

    try {

        console.log("Sending Data:", stud);

        const response = await save(stud);

        alert("Student inserted successfully!");

        console.log("Backend Response:", response.data);


    } catch (error) {

        console.log("Error:", error.response?.data || error.message);

        alert("Insertion failed!");

    }
};

    return (
        <div>

            <h2>Insert Student</h2>

            <input
                type="text"
                placeholder="Enter name"
                name="name"
                value={stud.name}
                onChange={handle}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter total marks"
                name="total_marks"
                value={stud.total_marks}
                onChange={handle}
            />

            <br /><br />

            <button type="button" onClick={hand}>
                Submit
            </button>

        </div>
    );
}

export default PostData;