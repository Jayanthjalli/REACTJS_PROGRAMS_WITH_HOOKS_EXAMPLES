import React, { useState, useRef, useEffect } from "react";

function UseRefEX() {

const [count, setCount] = useState(0);

const previousCount = useRef(0);

useEffect(() => {

previousCount.current = count;

}, [count]);

return (

<div>

<h2>Current: {count}</h2>

<h2>Previous: {previousCount.current}</h2>

<button onClick={() => setCount(count + 1)}>

Increase

</button>

</div>

);

}

export default UseRefEX;





// import React, { useRef,useState } from "react";

// function UseRefEX() {

// const inputRef = useRef(0);
// const [state, setState] = useState(0);

// const handleFocus = () => {

// inputRef.current.focus();

// };

// return (

// <div>

// <h2>useRef Example</h2>
// {state}
// <button onClick={() => setState(state + 1)}>Increment State</button>
// <input

// type="text"

// ref={inputRef}

// placeholder="Enter your name"

// />

// <button onClick={handleFocus}>

// Focus Input

// </button>

// </div>

// );

// }

// export default UseRefEX;

