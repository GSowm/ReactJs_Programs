import React from 'react';
import CompB from './CompB';

let CompA =()=>{
    let price = 399;
    let loc = ["Bang", "Chennai"];

    return <div>
        <h2>Component A</h2>
        <hr />
        <CompB cost={price} msg={"GM"} locations={loc}/>
    </div>
}
export default CompA;