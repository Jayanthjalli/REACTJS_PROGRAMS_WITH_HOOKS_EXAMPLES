import { useEffect, useState } from "react";
import { getDelete, getDetails } from "./Serviceex";
import { useNavigate } from "react-router-dom";

function GetStudents(){
const navigate=useNavigate();
    const [stud,setStud]=useState([]);
    const load=async ()=>{
const result= await getDetails();
    setStud(result.data);
    };

    const del1=async (id)=>{
await getDelete(id);
load();
    };
useEffect(()=>{
    load();
},[]);
    return(
        <div>
            <h2>Get Students</h2>
<table border="2">
<thead>

<th>
expenseId
    </th><th>
title
    </th><th>
description
    </th><th>
amount
    </th><th>
category
    </th><th>
paymentMode
    </th><th>
expenseDate
    </th><th>
location
    </th>
    <th>
Actions
    </th>
    </thead>

    <tbody>
{stud.map(s=>(

<tr key={s.expenseId}>
<td>{s.expenseId}</td>
<td>{s.title}</td>
<td>{s.description}</td>
<td>{s.amount}</td>
<td>{s.category}</td>
<td>{s.paymentMode}</td>
<td>{s.expenseDate}</td>
<td>{s.merchantName}</td>
<td>{s.location}</td>

<button  onClick={()=> navigate(`/edit/${s.expenseId}`)}>Edit</button>
<button type="button" onClick={()=>del1(s.expenseId)}>Delete</button>

</tr>



))}
        </tbody>

</table>

             
        </div>  
    )
}
export default GetStudents;