
import { useState } from "react";

function Eleven() {

    const [show, setShow] = useState(true);

    const change = () => {
        setShow(!show);
    };

    return (
        <div>

            <button type="button" onClick={change}>
                {show ? "Hide" : "Show"}
            </button>

            {show && <p>Hello, Welcome to React!</p>}
            {!show && <p>Go!</p>}

        </div>
    );
}

export default Eleven;
