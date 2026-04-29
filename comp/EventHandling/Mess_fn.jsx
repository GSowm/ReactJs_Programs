import { useState } from "react";

let Message=()=>{
    let [msg, setMsg] = useState("Hello");
    let upadateHandler = (value)=>{
        setMsg(value);
    }

    return <div>
        <h2>Current Value: {msg}</h2>
        <button onClick={upadateHandler.bind(null,"Good morning")}>GM</button>
        <button onClick={upadateHandler.bind(null,"Good afternoon")}>GA</button>
        <button onClick={upadateHandler.bind(null,"Good evening")}>GE</button>
        <button onClick={upadateHandler.bind(null,"Good night")}>GN</button>
    </div>
}
export default Message;