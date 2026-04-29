import React, { useState } from "react";
let Counter=()=>{

    let [counter, setcounter] = useState(1);

    let incrHandler=()=>{
        setcounter(counter+1);
    }

    let decrHandler=()=>{
        setcounter(counter-1);
    }

    return <div>
        <h2>Counter Component</h2>
        <h3>Counter value:{counter}</h3>
        <button onClick={decrHandler} disabled={counter<=0}>DEC -</button>
        <button onClick={incrHandler}>Inc +</button>
    </div>
}
export default Counter;