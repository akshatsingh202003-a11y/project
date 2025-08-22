import axois from "axios";
import { useState} from "react";
import { Await } from "react-router-dom";

function HookDemo2()
{
    const [ formData , setFormData ] = useState({})
    const [msg , setMsg ] = useState(null)

    function inputdata(e)
    
    {
        setFormData({ ...formData , [e.target.name ]: e.target.value })
        
    //     console.log(e);
    //     console.log(e.target);
    //     console.log(e.target.name);
    //     console.log(e.target.value);

    }


    async function formHandler(event)
    {
        event.preventDefault()
        const res=await axois.post("http://localhost:8000/admin/addUser",formData)
        setMsg(res.data.msg)
    }

    return(
        <>
        <h1> Hook Demo 2 </h1>
        <div align='center'>
            <form method="post" onSubmit={formHandler} >
            user Name : <input type="text" name="unm" onInput={inputdata} /> <br />
             password: <input type="password" name="pwd" onInput={inputdata} /> <br />
             mail: <input type="email" name="mailId" onInput={inputdata} /> <br />
              user Name : <input type="submit" name="subBtn" /> <br />
            </form>

            { msg && ( <p className="alert alert-success w-50 m-auto"> { msg }</p>)}


         </div>
        </>
    )

}
export default HookDemo2