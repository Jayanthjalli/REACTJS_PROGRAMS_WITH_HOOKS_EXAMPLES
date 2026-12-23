
import { useState } from "react";
import { insertEx } from "./ServiceLayer";
import { useNavigate } from "react-router-dom";

function CampusPost() {
const navigate = useNavigate();
    const [stat, setStat] = useState({
        title: "",
        description: "",
        amount: 0,
        category: "",
        paymentMode: "",
        expenseDate: "",
        merchantName: "",
        location: ""
    });

    const handle = (e) => {
        setStat({
            ...stat,
            [e.target.name]:
                e.target.name === "amount"
                    ? Number(e.target.value)
                    : e.target.value
        });
    };

    const save = async () => {
        try {
            console.log("Sending Expense Data:", stat);

            const response = await insertEx(stat);

            alert("Expense inserted successfully!");

            console.log("Backend Response:", response.data);

            setStat({
                title: "",
                description: "",
                amount: 0,
                category: "",
                paymentMode: "",
                expenseDate: "",
                merchantName: "",
                location: ""
            });

            navigate("/getstudents");

        } catch (error) {
            console.log(
                "Error:",
                error.response?.data || error.message
            );

            alert("Expense insertion failed!");
        }
    };

    return (
        <div>

            <h1>Insert Expense</h1>

            <input
                type="text"
                name="title"
                placeholder="Enter expense title"
                value={stat.title}
                onChange={handle}
            />
            <br /><br />

            <textarea
                name="description"
                placeholder="Enter description"
                value={stat.description}
                onChange={handle}
            />
            <br /><br />

            <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                value={stat.amount}
                onChange={handle}
            />
            <br /><br />

            <input
                type="text"
                name="category"
                placeholder="Enter category"
                value={stat.category}
                onChange={handle}
            />
            <br /><br />

            <select
                name="paymentMode"
                value={stat.paymentMode}
                onChange={handle}
            >
                <option value="">Select Payment Mode</option>
                <option value="CASH">Cash</option>
                <option value="UPI">UPI</option>
                <option value="CARD">Card</option>
                <option value="NET_BANKING">Net Banking</option>
            </select>
            <br /><br />

            <input
                type="date"
                name="expenseDate"
                value={stat.expenseDate}
                onChange={handle}
            />
            <br /><br />

            <input
                type="text"
                name="merchantName"
                placeholder="Enter merchant name"
                value={stat.merchantName}
                onChange={handle}
            />
            <br /><br />

            <input
                type="text"
                name="location"
                placeholder="Enter location"
                value={stat.location}
                onChange={handle}
            />
            <br /><br />

            <button type="button" onClick={save}>
                Submit Expense
            </button>

        </div>
    );
}

export default CampusPost;
