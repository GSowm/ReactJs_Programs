import React, { useState } from "react";
let Messaage_function=()=>{
    let [msg,setMsg] = useState("Hello");
    
    let gmHandler=()=>{
        setMsg("Good morning");
    }

     let gnHandler=()=>{
        setMsg("Good Night");
    }

    return <div>
        <h2>Message_fn Component</h2>
        <h2>value ={msg}</h2>
        <button onClick={gmHandler}>GM</button>
        <button onClick={gnHandler}>GN</button>
    </div>
}
export default Messaage_function;