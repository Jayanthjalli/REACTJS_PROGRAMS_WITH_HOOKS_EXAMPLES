import { useState } from "react";
function Demo2Function(){
const [ds,setDs]=useState({
    slno:1,sname:"na",
});
    return(

        <div>

{ds.slno}
{ds.sname}

        </div>
    );


}

export default Demo2Function;