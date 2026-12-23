import { useEffect,useState } from "react";
function Demo4UseEffectEx(){
const [st,setSt]=useState(0);
useEffect(()=>{
    console.log("hello");
},[st]);
const handle=()=>{
    setSt(st+1);
}

    return (

        <div>

<h1>{st}</h1>
<button onClick={handle}>click me htr hgf</button>
            </div>
    );

}
export default Demo4UseEffectEx;