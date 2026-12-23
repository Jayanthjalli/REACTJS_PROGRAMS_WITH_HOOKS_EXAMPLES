import { Component } from "react";

export default class PropsExClass extends Component{
constructor(props){
super();
}
    render(){
        const {userno}=this.props;
        return(

            <div>
                <h1>{userno}</h1>



            </div>
        );
    }
}