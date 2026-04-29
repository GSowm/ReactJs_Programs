import React from "react";

export class Message extends React.Component {
    constructor(props){
        console.log("constructor first")
        super(props);
        this.state = {"msg":"Hello"};
    }

    gmHandler=()=>{
        this.setState({"msg":"GM"});
    }

    gaHandler=()=>{
        this.setState({"msg":"GN"});
    }

  render() {
    console.log("render method");
    return (
      <div>
        <h1>Message Component</h1>
        <h2>Value:{this.state.msg}</h2>
        <button onClick={this.gmHandler}>GM</button>
        <button onClick={this.gaHandler}>GN</button>
        </div>
    )
  }
}

export default Message;