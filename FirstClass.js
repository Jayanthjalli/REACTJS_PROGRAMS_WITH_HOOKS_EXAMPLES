import { Component } from "react";


class FirstClass extends Component{
constructor(){
    super();
    this.state={
        id:12,
        Usename:'jayanth',
    };
}
render(){
    return(
<div>
<h1>welcome to </h1>
<h1>{this.state.id}</h1>
<h1>{this.state.Usename}</h1>

</div>


    );
};}

export default FirstClass;