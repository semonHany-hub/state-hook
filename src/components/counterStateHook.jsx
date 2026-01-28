import React, {useState} from 'react'

function CounterStateHook(){
    const initialValue=0
    let [count, setCount]= useState(initialValue);
    let [name, setName]= useState("semon");

    const incrementBy5= ()=>{
        for(var i=0; i<5; i++)
            setCount(count+1);
    }

    return(
        <div>
            <h3>Counter: {count}  /  madeBy: {name}</h3>
            <div style={{display:"flex", justifyContent:"space-evenly"}}>
                <button onClick={()=>{setCount(count+1); setName("semonmon")}}>increment</button>
                <button onClick={()=>{setCount(initialValue); setName("semon")}}>Reset</button>
                <button onClick={()=>{setCount(count-1); setName("se")}}>Decrement</button>
            </div>
            <br/>
            <button onClick={incrementBy5}>IncrementBy 5</button> {/*gradually in a loop for fast processing*/}
        </div>
    )
}

export default CounterStateHook