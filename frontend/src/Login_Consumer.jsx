import "./Login_Consumer.css"
import { Link } from "react-router-dom";
export default function Login_Consumer() {
    return (
        <div>
            <div className="main_box">
                <h1>Login</h1>
                <input type="text" placeholder="enter email"></input>
                <br/>
                 <input type="text" placeholder="password"></input>
                  <br/>
                  <p>Not have an account ? <Link to="/Signup_Consumer" style={{ color: "#9a4b20" ,marginTop:"20px"}}>  Signup</Link></p>
                 <button>Login</button>
                 <p>Forget Password ?<Link to="/Forget_Password_Consumer" style={{ color: "#9a4b20",marginTop:"20px"}}>  Forget Password</Link></p>
            </div>
        </div>
    );
}

