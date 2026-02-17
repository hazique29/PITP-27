import { useState} from "react";

function counter(){
    const [count, setcount]= useState(0);

function increase(){
    setcount(count+1);
}
function decrease(){
    setcount(count-1);
}
function reset(){
    setcount(0);
}

 let message;
    if (count>10){
        message=<h3>High value</h3>
    }
    else if (count<0){
        message= <h3>Negative value</h3>
    }
    else{
        message=<h3>Normal value</h3>
    }
return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
        <h1>Counter App</h1>
        <h2>Count: {count}</h2>

        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>

        {message}
    </div>
    
);
}
export default counter;
