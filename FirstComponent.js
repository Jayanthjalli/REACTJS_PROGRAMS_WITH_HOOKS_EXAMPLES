// import { useState } from "react";

// export default function FirstComponent(){
// const [stud,useStud]=useState({
// stno:1,
// stname:"abcd",


// });

//     return(

// <div>
//     <h1>Hell ,{stud.stno}</h1>
//           <h1>Hell ,{stud.stname}</h1>

//     </div>
  

//     );
// }

//10/11/26


// import { useState } from "react";

// export default function FirstComponent(){
// const [stud,setStud]=useState(0);


// const increment=()=>{
//     setStud(stud+1);
// }


//     return(

// <div>
//     <h1>Hell ,{stud}</h1>
//     {/* <button onClick={()=>setStud(stud+1)}>Click</button> */}
//     <button type="button" onClick={increment}>incrment  </button><br/>
// <button type="button" onClick={()=>setStud(stud-1)}>Decrement</button><br/>
// <button type="button" onClick={()=>setStud(0)}>intial State</button><br/>

//     </div>
  

//     );
// }


import { useState } from "react";

export default function FirstComponent(){
const [stud,setStud]=useState({
stno:1,
stname:"abcd",


});
const namechange=()=>
{
setStud({stname:"jayanth"});
};

const increment=()=>
{
setStud({stno:stud.stno+1});
};
    return(

<div>
              <h1>Hell ,{stud.stname}</h1>

    <h1>Hell ,{stud.stno}</h1>
 <button type="button" onClick={increment}>change  </button><br/>
 {/* <button type="button" onClick={namechange}>changeNme  </button><br/> */}

    </div>
  

    );
}
