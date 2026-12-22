import { useState } from "react";
import "./Location_Consumer.css";
import { useLocation } from "react-router-dom";
import axios from "axios";
export default function Location_Consumer() {


 const routeLocation = useLocation();

    const consumerId = routeLocation.state?.consumerId;

    console.log(consumerId);
  const [location, setLocation] = useState({
    place: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [error, setError] = useState("");

async function savelocation() {
    try {
        if (
            !location.place ||
            !location.city ||
            !location.state ||
            !location.pincode
        ) {
            alert("All fields are required");
            return;
        }

        if (!consumerId) {
            alert("Consumer ID is missing. Please signup again.");
            return;
        }

        const response = await axios.post(
            "http://localhost:3000/location",
            {
                place: location.place,
                city: location.city,
                state: location.state,
                pincode: location.pincode,
                consumerId: consumerId
            }
        );

        alert(response.data.message);

    } catch (error) {
        console.log(error);

        alert(
            error.response?.data?.message ||
            "Unable to save location"
        );
    }
}

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`
          );

          const data = await response.json();
          const address = data.address;

          setLocation({
            place: address.residential || address.suburb ||
                   address.neighbourhood || address.road || "",
            city: address.city || address.town || "",
            state: address.state || "",
            pincode: address.postcode || ""
          });

          setError("");
        } catch {
          setError("Unable to fetch address");
        }
      },
      (err) => setError(err.message)
    );
  };

  // Handle manual input
  const handleChange = (e) => {
    setLocation({
      ...location,
      [e.target.name]: e.target.value
    });
  };

  return (
   <div className="location-page">
  <div className="location-card">
    <h2>Delivery Location</h2>
    <p className="location-subtitle">
      Tell us where you want your tiffin delivered ❤️
    </p>

    <button className="detect-btn" type="button" onClick={getLocation}>
      Detect My Location
    </button>

    <div className="or-divider">OR</div>

    <h3>Enter Location Manually</h3>

    <input className="location-input" name="place" placeholder="Enter Area / Locality" value={location.place} onChange={handleChange} />
    <input className="location-input" name="city" placeholder="Enter City" value={location.city} onChange={handleChange} />
    <input className="location-input" name="state" placeholder="Enter State" value={location.state} onChange={handleChange} />
    <input className="location-input" name="pincode" placeholder="Enter Pincode" value={location.pincode} onChange={handleChange} />

    <button className="save-location-btn" type="button" onClick={savelocation}>
      Save Location
    </button>

    {error && <p className="location-error">{error}</p>}
  </div>
</div>
  );
}