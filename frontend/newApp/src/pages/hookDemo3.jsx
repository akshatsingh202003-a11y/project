import { useRef } from "react"

function HookDemo3()
{
    const inRef =useRef(null)
    function btnClick()
    {
        console.log(inRef.current);
        console.log(inRef.current.name);
        console.log(inRef.current.value);
        inRef.current.style.border='2px solid red'
        
    }
    return(
        <>
        <h1>Hook Demo 3</h1>
        <input type="text" name="unm" ref={inRef} />
        <button onClick={btnClick} > Button </button>
        </>
    )
        

}

export default HookDemo3