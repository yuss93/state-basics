import { useState } from "react";
function Button(){
    const [cartNumber,setCartNumber] = useState(0);
    function handleClick(){
        setCartNumber(cartNumber +1);
    }
    return <button onClick={handleClick}>Cart: {cartNumber}</button>;
}
export default Button;