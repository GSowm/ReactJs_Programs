import React, { Component } from 'react'
import Emp1 from './Emp1'

export class User1 extends React.Component {
    Uname = "RG";
    Gender = "Male";
    Salary = 45000.45;

  render() {
    return (
      <div>
        <h2>User1 Component</h2>
        <hr />
        <Emp1 EmpName={this.Uname} Gender={this.Gender} EmpSalary={this.Salary}/>
      </div>
    )
  }
}
export default User1;