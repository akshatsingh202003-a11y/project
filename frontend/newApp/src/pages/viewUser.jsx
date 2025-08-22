import axios from "axios";
import { useContext, useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { userContext } from "../context/globalContext";


function ViewUser()
{
    const [count , setCount ] = useState(0)
    const [ userData , setUserData ] =useState([])

    const {token, header } = useContext(userContext)

    const imgCss = {width:"30px" , height :"30px", borderRadius:"50px "}

    async function fetchAllData()
    {
        const res= await axios.get("http://localhost:8000/admin/showUser",header)
        // console.log(res);
        setUserData(res.data.userData);
    }

    useEffect(()=>{
        fetchAllData()
    },[])

    async function deleteUser(uid)
    {
        if(confirm(" Are you sure want to delete..."))
        {
           const res =await axios.delete(`http://localhost:8000/admin/deleteUser/${uid}`,header)
           console.log(res);
           

           if(res.data.succes)
           {
            alert(res.data.msg)
            fetchAllData()
           }
            
        }
        
    }

    // useEffect(()=>{
    //     console.log("Hi from useEffect");
    // }, [ count ])


    return(
        <>
        <h1>View all User Component</h1>



        { userData.length > 0 && (
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th> Profile Pic </th>
                        <th> User Name </th>
                        <th> Email ID </th>
                        <th> Password </th>
                        <th> User Role </th>
                        <th> Active </th>
                        <th> edit </th>
                        <th> Delete </th>
                    </tr>
                </thead>
                <tbody>
                    { userData.map((user)=>(
                        <tr>
                            <td><img  src={ user.profilePic ? `http://localhost:8000/${user.profilePic}` :'/images/man.png'} style={imgCss} /></td>
                            <td> { user.userName} </td>
                            <td> { user.emailId} </td>
                            <td> { user.password} </td>
                            <td> { user.hasRole} </td>
                            <td className={user.isActive ?'text-succes':'text-danger'}>
                             { user.isActive ?'Active':'Inactive'}</td>
                            <td> <Link to={`/dash/edit/${user._id}`} className="btn btn-sm btn-outline-primary" >Edit </Link> </td>

                            <td>
                                <button onClick={()=>deleteUser(user._id)} className="btn btn-sm btn-outline-danger">Delete</button>
                            </td>

                        </tr>
                    )) }
                </tbody>
            </table>
        )}





        <button onClick={()=>setCount+1 }> Button </button>
        </>
    )
}

export default ViewUser;