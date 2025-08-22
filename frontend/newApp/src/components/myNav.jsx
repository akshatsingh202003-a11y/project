import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom"
import { userContext } from "../context/globalContext";

function Navbar()
{
    const Navigate = useNavigate();
    const { userName , logout} = useContext(userContext)
    const handleLogout = () => {
        logout()
    };
    return( 

        <nav className="navbar navbar-expand-md bg-secondary navbar-dark">

                <button className="navbar-toggler" data-toggle="collapse" data-target="#myNav">
                    <span className="navbar-toggler-icon">
                    </span>
                </button>

                <Link to="#" className="navbar-brand">
                    <img src="" />
                </Link>

                <div className="collapse navbar-collapse" id="myNav">
                    <ul className="navbar-nav">
                        <li className="nav-item"><Link className=" nav-link" to="/dash/home">HOME</Link></li>
                        <li className="nav-item"><Link className=" nav-link" to="/dash/adduser">ADD USER</Link></li>
                        <li className="nav-item"><Link className=" nav-link" to="/dash/viewuser">SHOW USER</Link></li>



                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" to="#" data-toggle="dropdown">Link 3</Link>
                            <div className="dropdown-menu">
                                <Link className="dropdown-item" to="/Hook1">Hook Demo 1</Link>
                                <Link className="dropdown-item" to="/Hook2">Hook Demo 2</Link>
                                <Link className="dropdown-item" to="/Hook3">Hook Demo 3</Link>
                                <Link className="dropdown-item" to="/Hook4">Hook Demo 4</Link>
                                <Link className="dropdown-item" to="#">Link 1</Link>
                                <Link className="dropdown-item" to="#">Link 1</Link>
                            </div>
                        </li>





                        <li className="nav-item"><Link className=" nav-link" to="#">Link 4</Link></li>
                        <li className="nav-item"><Link className=" nav-link" to="#">Link 5</Link></li>
                    </ul>
                    
                    <span class name ="navbar-text ml-auto">
                        welcome <b> (userName) </b> <button onClick={handleLogout} className="btn btn-smbtn-warning" >Logout</button>
                    </span>
                    
                </div>
                        <li className="nav-item "><Link className=" nav-link" to="/logout">LOG OUT</Link></li>

            </nav>
    )
       
}

export default Navbar