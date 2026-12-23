import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEdit, updateExpense } from "./Serviceex";

function EditStudents(){
    const navigate = useNavigate();
    const {id}=useParams();
const [res,setRes]=useState({
    expenseId:"",   
    title:"",
    description:"",
    amount:0,   
    category:"",
    paymentMode:"",
    expenseDate:"",
    merchantName:"",
    location:""
});
useEffect(()=>{
const loaddata=async ()=>{
const result=await getEdit(id);
setRes(result.data);
};
loaddata();
}, [id]);

const handleDescriptionClick = (e) => {
    setRes({
        ...res,
        [e.target.name]: e.target.value
    });
};
const handleUpdate = async () => {
    await updateExpense(id, res);
    navigate("/getstudents");
};

    return(
        <div>
<h1>edit details :{id}</h1>
<input type="text" name="expenseId" value={res.expenseId} ></input>
<input type="text" name="description" value={res.description} onChange={handleDescriptionClick}></input>
<input type="text" name="amount" value={res.amount} onChange={handleDescriptionClick}></input>
<input type="text" name="paymentMode" value={res.paymentMode} onChange={handleDescriptionClick}></input>
<input type="text" name="category" value={res.category} onChange={handleDescriptionClick}></input>

<input type="text" name="title" value={res.title} onChange={handleDescriptionClick}></input>
<input type="text" name="merchantName" value={res.merchantName} onChange={handleDescriptionClick}></input>
<input type="text" name="location" value={res.location} onChange={handleDescriptionClick}></input>

<input type="text" name="expenseDate" value={res.expenseDate}  onChange ={handleDescriptionClick}></input>
<button type="button" onClick={()=>handleUpdate()}>update</button>
        </div>
    );
}

export default EditStudents;