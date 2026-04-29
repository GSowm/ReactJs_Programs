import React from "react";

let CompB = (props)=>{
    return <div>
        <h2>Component B</h2>
        <pre>{JSON.stringify(props)}</pre>
        <h3>Cost:{props.cost}</h3>
        <h3>Wish Message:{props.msg}</h3>
        <h3>Loctions:{props.locations[0]}</h3>
    </div>
}
export default CompB;