import { useState } from "react";
function LogicalConditional(){
const [se,setSe]=useState(0);
const [notification,setNotification]=useState(false);

const hadle=()=>{
    const newCount=se+1;
setSe(newCount);
if(newCount>1){
setNotification(!notification);
}
}
    return(
        <div>

<h1> {se} </h1>
<h2>{notification && <p>"hi u have notification"</p>}</h2>
<button onClick={hadle}>click</button>
        </div>
    );
}

export default LogicalConditional;