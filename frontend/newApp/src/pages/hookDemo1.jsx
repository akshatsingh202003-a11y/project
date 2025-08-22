
import { useState} from "react";

function HookDemo1()
{
    console.log("Componnet Rendered...");
    let [count, setCount] = useState(0)
    return(
        <>
        <h1> Hook Demo 1 </h1>
        <div align='center'>
            count :{count} <br />

            <button onClick={()=>setCount(count+1) } >button</button>
        </div>


        </>
    )

}
export default HookDemo1