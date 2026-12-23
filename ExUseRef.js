import { useRef,useState } from "react";

function ExUseRef(){
    const useSe=useRef();
    const [st,setSt]=useState(0);
const handle=()=>{
    useSe.current.focus();
}
const hs=()=>{
    setSt(st+1);
}
return(
    <div>
        {st}
<input type="text" ref={useSe}></input>
setSt
<button onClick={hs}>Increment </button>

<button onClick={handle}>Click </button>

        </div>
);
}

export default ExUseRef;