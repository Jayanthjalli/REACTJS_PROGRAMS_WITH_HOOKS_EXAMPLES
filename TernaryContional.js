import { useState } from "react";
function TernaryContional(){
const [se,setSe]=useState(true);
const handle=()=>{
    setSe(!se);
}
    return(
        <div>

<h1>{se?"hai":"goodbye"}   </h1>
<button onClick={handle}>click me </button>
            </div>
    );
}

export default TernaryContional;