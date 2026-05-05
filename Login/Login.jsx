import { useState } from "react";

let Login= ()=>{
    
    let [user, setUser] = useState({email:"", pwd:""})
    
   /*  let emailHandler=(event)=>{                                    used for updating username and password
        console.log(user);
        setUser({...user,"email":event.target.value});
    }
    
    let pwdHandler=(event)=>{
        setUser({...user,"pwd":event.target.value});
    } */

    let updateHandler = (event)=>{
        setUser({...user,[event.target.name]:event.target.value})           //Common Handler used for more no of handlers
    }

    let submitHandler=(event)=>{
        alert(JSON.stringify(user));
    }

    return <div>
        <h3>Login Component</h3>
        <pre>{JSON.stringify(user)}</pre>
        <form onSubmit={submitHandler}>
            Email:<input type="email" onChange={updateHandler} name="email"/><br /><br />
            Password:<input type="password" onChange={updateHandler} name="pwd"/><br /><br />
            <input type="submit" value="Login" />
    </form>
    </div>
}
export default Login;