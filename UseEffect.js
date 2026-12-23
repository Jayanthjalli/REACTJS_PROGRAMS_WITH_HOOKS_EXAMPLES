import { useEffect,useState } from "react";

function UseEffect() {
const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("Hi");
    }, [count]); // it is used to run the code every time the component is rendered.
    // it  is used to run the code only once when the component is mounted.
  useEffect(() => {
        console.log("helljkjh o"); 
    });
//    it is used to run the code every time the component is rendered.

    return (
        <div>
            <h1>Hello</h1>
            <h1>Worl</h1>
            <p>Count: {count}</p> 
            {/* it is used to run the code every time the component is rendered. */}
            <button type="button" onClick={() => setCount(count + 1)}>Click</button>
        </div>
    );
}

export default UseEffect;