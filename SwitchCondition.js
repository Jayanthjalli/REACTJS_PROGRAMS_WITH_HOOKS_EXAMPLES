
import { useState } from "react";

function SwitchCondition() {

    const [value, setValue] = useState('one');

    const hand = () => {

        switch (value) {

            case 'one':
                return <h2>This is one</h2>;

            case 'two':
                return <h2>This is two</h2>;

            default:
                return <h2>This is evening</h2>;
        }
    };

    return (
        <div>

            {hand}

            <button onClick={() => setValue('one')}>
                One
            </button>

            <button onClick={() => setValue('two')}>
                Two
            </button>

            <button onClick={() => setValue('three')}>
                Three
            </button>

        </div>
    );
}

export default SwitchCondition;
