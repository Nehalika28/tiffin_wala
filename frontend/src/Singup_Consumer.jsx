import "./Signup_Consumer.css";
import { Link,useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
export default function Signup_Consumer() {
    const navigate =useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [password, setpassword] = useState("");
    const [confirm_password, setconfirm_password] = useState("");
    async function handleSignup() {
    try{
      if(!name ||!email||!number ||!password||!confirm_password){
        alert("all fields is required");
        return;
      }
      if(password!==confirm_password){
        alert("password must be same as confirm password");
      }
      const user=await axios.post("http://localhost:3000/signup_consumer",{
        name,
        email,
        number,
        password,
        confirm_password
      })
        alert(user.data.message);

            // Navigate after successful signup
            navigate("/Login_Consumer");
    }
    catch(error){
        console.log(error);
           if (axios.isAxiosError(error)) {
                alert(error.response?.data?.message || "Signup failed");
            } else {
                alert("Something went wrong");
            }
    }
}
    return (
        <div>
            <div className="inner">
                <h1>Signup as Consumer</h1>

                <input type="text" placeholder="name" value={name} onChange={(e)=>setName(e.target.value)}></input>
                <br />
                <input type="email" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
                <br />
                <input type="tel" placeholder="number" value={number} onChange={(e)=>setNumber(e.target.value)}></input>
                <br />
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setpassword(e.target.value)}></input>
                <br />
                <input type="password" placeholder="Confirm Password" value={confirm_password} onChange={(e)=>setconfirm_password(e.target.value)}></input>
                <br />
                <button id="signup" onClick={handleSignup}>Signup</button>
                <br />
                <p>Already have an account? <Link to="/Login_Consumer" style={{ color: "#9a4b20" }}>  Login</Link> </p>
                <p>----------------OR-----------------</p>
                <button>Signup with Google</button>
            </div>
        </div>
    )
}