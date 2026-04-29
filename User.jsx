import React from "react";
import Emp from "./Emp";

let User = ()=>{
    let Uname = "RG";
    let Gender = "Male";
    let Salary = 45000.45;

    return <div>
        <h2>User Component</h2>
        <hr />
        <Emp Ename={Uname} Gender={Gender} Esalary={Salary}/>
    </div>
}
export default User;