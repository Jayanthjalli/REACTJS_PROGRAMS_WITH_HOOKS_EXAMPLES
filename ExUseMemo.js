import { useMemo, useState } from "react";

function ExUseMemo(){
const [se,setSe]=useState(0);
const h=useMemo(()=>{
    return se*se;
},[se]);
const inn=()=>{
setSe(se+1);
};
    return(
        <div>
            {se}

<button onClick={inn}>Increment</button>
{h}
            </div>

    );
}

export default ExUseMemo;
