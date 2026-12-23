import { useState } from "react";
function IfConditional(){
const [st,setSt]=useState(true);

if(!st){
 return(
        <div>

          <h1> hai </h1>
        </div>
    );
}else{
 return(
        <div>

          <h1> goodbye </h1>
        </div>
    );
}
}

export default IfConditional;

