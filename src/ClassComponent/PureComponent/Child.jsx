import React, {Component } from 'react'

export default class Child extends Component {
    shouldComponentUpdate(){
          return false

    }
   
       
  
    
  render() {
     console.log("child component is render");
    return (
      <>
      <h2>This is child component</h2>
      </>
    )
  }
}
