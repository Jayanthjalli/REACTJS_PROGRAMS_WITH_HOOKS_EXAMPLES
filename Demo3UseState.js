import { useState } from "react";

function Demo3UseState(){
const [st,setSt]=useState(0);
const [st1,setSt1]=useState({sno:1,sname:"kavya"});
const han=()=>setSt1({sno:st1.sno+1});
const han1=()=>setSt1({sname:"jaya"});

    return(
        <div>
            {st}
<button onClick={()=>setSt(st+1)}>Increment</button>

<button onClick={()=>setSt(st-1)}>Decrement</button>
<button onClick={()=>setSt(0)}>Intial Value</button>
{st1.sno}

<button onClick={han}>Decrement</button>
{st1.sname}

<button onClick={han1}>Intial Value</button>
        </div>
    );

}
export default Demo3UseState;