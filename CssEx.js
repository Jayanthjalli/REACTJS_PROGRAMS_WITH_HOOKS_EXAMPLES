
import {  useContext } from "react";
import { ThemeContext } from "./App"; 
function CssEx(){
const the=useContext(ThemeContext);
// const Para=styled.p`
// background-color:blue;
// color:white;

// `
// const Par1=styled.p`
// background-color:yellow;
// color:white;

// `
    return (
        <div>
{the}

{/* <Para>sandhya</Para>

<p>bhavya</p>
<h1 className="{10>20? 'Para:`Para1`}">hello</h1>
<Para>kvaya</Para> */}
        </div>
    );
}

export default CssEx;




// import "./Mystyle.css";
// import styles from "./ModulesStyle.module.css";
// function CssEx(){

//     return (
//         <div>


// <p className="mypa">hello</p>

// <p className={styles.mydiv}>jayanth</p>


//         </div>
//     );
// }

// export default CssEx;
// {/* <p style={{color:'red'}}>hello</p> */}
