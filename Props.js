import { Component } from "react";


class Demo1Class extends Component{
constructor(){
    super();
    this.state={
        slno:1,sname:"jayanth"
    };
}
render(){
    return (
        <div>

{this.state.slno}
{this.state.sname}

        </div>
    );
}}

export default Demo1Class;