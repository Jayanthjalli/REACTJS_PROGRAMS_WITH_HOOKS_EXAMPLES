import { useReducer } from "react";
function Reducer(state,action){

switch(action.type){
    case 'Increment':
        return state+1;
        case 'Decrement':
        return state-1;
        case 'Double':
        return state+state;
         case '':
        return 0;
        default :
        return state;
}

}
function ExUseReducer(){
const [count,dispatch]=useReducer(Reducer,0);


    return(
        <div>

{count}
<button onClick={()=>{dispatch({type:'Increment'})}}>Increment</button>
<button onClick={()=>{dispatch({type:'Decrement'})}}>Decrement</button>
<button onClick={()=>{dispatch({type:'Double'})}}>Double</button>
<button onClick={()=>{dispatch({type:''})}}>Intial</button>



        </div>
    );
}

export default ExUseReducer;