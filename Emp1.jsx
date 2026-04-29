import React, { Component } from 'react'

export class Emp1 extends React.Component {
  render() {
    return (
      <div>
        <h2>Emp1 Component</h2>
        <pre>{JSON.stringify(this.props)}</pre>

        <h3>Employee Name: {this.EmpName}</h3>
        <h3>Employee Gender: {this.Gender}</h3>
        <h3>Employee Salary: {this.EmpSalary}</h3>
    </div>
    )
  }
}
export default Emp1;