import { useState } from "react";

export default function Location_Consumer() {

  const [location, setLocation] = useState({
    place: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [error, setError] = useState("");

  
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
    <div>
      <h2>Consumer Signup</h2>

      <button type="button" onClick={getLocation}>
        Detect My Location
      </button>

      <h3>Or Enter Location Manually</h3>

      <input
        name="place"
        placeholder="Enter Area / Locality"
        value={location.place}
        onChange={handleChange}
      />

      <input
        name="city"
        placeholder="Enter City"
        value={location.city}
        onChange={handleChange}
      />

      <input
        name="state"
        placeholder="Enter State"
        value={location.state}
        onChange={handleChange}
      />

      <input
        name="pincode"
        placeholder="Enter Pincode"
        value={location.pincode}
        onChange={handleChange}
      />

      <button type="button" onClick={() => console.log(location)}>
        Save Location
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}