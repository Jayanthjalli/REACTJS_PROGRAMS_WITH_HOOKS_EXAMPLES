import { useCallback, useState } from "react";

function UseCallBackEx(){

const [st,setSt]=useState(0);
const incre=useCallback(()=>{
    setSt(st=>st+1);
    console.log("hai");
},[]);

    return(

        <div>

<button onClick={incre}>
count{st}

</button>
        </div>
    );
}

export default UseCallBackEx;