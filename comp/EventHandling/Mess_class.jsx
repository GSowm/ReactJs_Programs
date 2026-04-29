import React, { Component } from 'react'

export class Mess_class extends React.Component {

    constructor(props) {
    super(props);
    this.state = {
      msg: "Hello"
    };
    }

    updateHandler = (value) => {
    this.setState({ msg: value });
  };

  render() {
    return (
      <div>
        <h2>Mess_class</h2>

        <h2>Current Value: {this.state.msg}</h2>
        <button onClick={() => this.updateHandler("Good morning")}>GM</button>
        <button onClick={() => this.updateHandler("Good afternoon")}>GA</button>
        <button onClick={() => this.updateHandler("Good evening")}>GE</button>
        <button onClick={() => this.updateHandler("Good night")}>GN</button>
      </div>
    )
  }
}

export default Mess_class
