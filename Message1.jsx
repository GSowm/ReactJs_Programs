import React, { useState } from "react";

const Message=()=>{
    let [msg, setMsg] = useState("Hello");
    let gmHandler = ()=>{
        setMsg("Good morning");
    }
    let gaHandler = ()=>{
        setMsg("Good Night");
    }
    return    <div>
        <h3>Message value:{msg}</h3>
        <button onClick = {gmHandler}>GM</button>
        <button onClick={gaHandler}>GA</button>
    </div>
}
export default Message;