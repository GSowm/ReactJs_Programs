import React from "react";

let Emp= (props)=>{
    return <div>
        <h2>Emp Component</h2>

        <pre>{JSON.stringify(props)}</pre>

        <h3>Employee Name:{props.Ename}</h3>
        <h3>Employee Gender:{props.Gender}</h3>
        <h3>Employee Salary:{props.Esalary}</h3>
    </div>
}
export default Emp;