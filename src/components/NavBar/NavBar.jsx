import "./NavBar.css"
import Message from "../../assets/message.svg"
import Form from "../../assets/form.svg"
import Dashboard from "../../assets/dashboard.svg"
import { NavLink } from "react-router-dom"


export default function NavBar() {
    return (
        <>
            <div className="navigation">
                <NavLink className="navlink-container" to="/messages">
                    <div className="icons-container">
                        <img className="icons" src={Message} /> <br />
                    </div>
                    <p>message</p>
                </NavLink>
                <NavLink className="navlink-container" to="/messages">
                    <div className="icons-container">
                        <img className="icons" src={Form} /> <br />
                    </div>
                    <p>form</p>
                </NavLink>
                <NavLink className="navlink-container" to="/Support-tickets">
                    <div className="icons-container">
                        <img className="icons" src={Dashboard} /> <br />
                    </div>
                    <p>dashboard</p>
                </NavLink>
            </div>
        </>
    )
}