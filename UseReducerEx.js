import { useReducer } from "react";


function Reducer(state,action){
switch(action.type){
case 'Increment':
  return  state+1;


case 'decrement':
  return  state-1;
default:
    return state;


}
}



function UseReduce() {
        const  [count,dispatch]=useReducer(Reducer,0);


    return (
<div>
{count}
  <button type="button" onClick={()=>{dispatch({type:'Increment'})}}>Increment</button>

<button type="button" onClick={()=>{dispatch({type:'decrement'})}}>decrement</button>


</div>
    );
}
export default UseReduce; 