import "./mainpage.css"
import { useNavigate } from 'react-router-dom';


export default function MainPage() {
    const navigate=useNavigate();
    function handleConsumer(){
        navigate('/Signup_Consumer')
    }
    function handleCenter(){
navigate('/Signup_Center')
    }
    return (
        <div>
            <nav style={{display:"flex"}} className="navbar">
                <h3>TiffinWala</h3>
                 <div>
                <button onClick={handleConsumer}>Consumer</button>
                <button onClick={handleCenter}>Tiffin Center</button>
            </div>
            </nav>
        <div className="hero">
         
            <h1 className="website-name">
                TiffinWala
            </h1>

            <p className="tagline">
                Homemade happiness, delivered.
            </p>

            <img
                className="main-tiffin"
                src="/Tiffin01.png"
            />

           
         
           <img className="food food1" src="/khana.png" />
                <img className="food food2" src="/idli.png" />
                <img className="food food3" src="/burger01.png" />
                <img className="food food4" src="/khana.png" />
                <img className="food food5" src="/burger01.png" />
                <img className="food food6" src="/idli.png" />
                <img className="food food7" src="/khana.png" />

          

        </div>
        </div>
    )
}