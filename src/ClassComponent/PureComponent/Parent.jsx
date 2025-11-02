import React, { Component } from 'react'
import Child from './Child';

export default class Parent extends Component {
    constructor() {
        super()
        this.state = {
            num: 1
        }
    }
    render() {
        console.log("parent component is render");

        return (
            <>
                <h1>Class component should component update vs pure component</h1>
                <h2>This is parent componnent</h2>
                <h3>num={this.state.num}</h3>
                <button onClick={() => this.setState({ num: this.state.num + 1})}> incerement</button>
            <hr/>
            <Child/>
            </>
        )
    }
}
