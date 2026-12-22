
import Mainpage from "./mainpage";
import Consumer from "./Consumer";
import Center from "./Center";
import Login_Consumer from "./Login_Consumer";
import Signup_Consumer from "./Singup_Consumer"
import Login_Center from "./Login_Center";
import Signup_Center from "./Signup_Center.jsx"
import Forget_Password_Consumer from "./Forget_Password_Consumer.jsx"
import Location_Consumer from "./Location_Consumer.jsx"
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/Consumer" element={<Consumer />} />
        <Route path="/Center" element={<Center />} />
        <Route path="/Login_Consumer" element={<Login_Consumer />} />
        <Route path="/Signup_Consumer" element={<Signup_Consumer />} />
        <Route path="/Login_Center" element={<Login_Center />} />
        <Route path="/Signup_Center" element={<Signup_Center />} />
        <Route path="/Location_Consumer" element={<Location_Consumer />} />
                <Route path="/Forget_Password_Consumer" element={<Forget_Password_Consumer />} />
      </Routes>
    </BrowserRouter>
  );
}

