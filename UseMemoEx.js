import { useMemo, useState } from "react";

function UseMemoEx() {

    const [user, setUser] = useState(0);

    const chang = () => {
        setUser(user + 1);
    };

    const h = useMemo(() => {
        return user * user;
    }, [user]);

    return (
        <div>
            {"usestate: " + user}
            {"usememo square: " + h}

            <button type="button" onClick={chang}>
                change
            </button>
        </div>
    );
}

export default UseMemoEx;