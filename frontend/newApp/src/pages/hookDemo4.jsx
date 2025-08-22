import { useContext } from "react"
import {createContext, useState } from "react"

const UserNameContext = createContext()

function HoookDemo4()
{
    const [name,SetName] = useState("sachin")
    return(
        <>
        <UserNameContext.Provider value={{name , SetName}} >
        <h1> Hook Demo 4</h1>
        {name}
        <CompA />
        </UserNameContext.Provider>
        </>
    )

}

function CompA()
{
    return(
        <>
        <h4> Comp A</h4>
        <CompB />
        </>
    )
}

function CompB()
{
   const{ name,SetName}= useContext(UserNameContext);

    return(
        <>
        <h4> Comp B</h4>
        Name:{name }
        <button onClick={()=> SetName('Akshat')}>Change Name</button>
        </>
    )
}







export default HoookDemo4