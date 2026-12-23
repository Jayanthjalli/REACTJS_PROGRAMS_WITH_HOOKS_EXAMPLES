import { useState,useEffect } from "react";
import { getI } from "./Serviceex";

function RetrieveData(){
const [st,setSt]=useState('');

const loaddata=async ()=>{
   const tr=await getI();
setSt(tr.data);
}
useEffect(()=>{
 
loaddata();

},[]);
    return(
        <div>
<p>{st}</p>


        </div>



    );
}

export default RetrieveData;
