import UserContext from "./context.js";
import Receive from "./receive.jsx"

function Variant()
{
    return (
        <UserContext.Provider value="Tejasree">
            <Receive></Receive>
        </UserContext.Provider>
    );
}
export default Variant;