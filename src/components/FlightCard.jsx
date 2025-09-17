import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ReservationContext } from "../context/ReservationContext";
import "../styles/flightspage.css";

const FlightCard = ({ flight }) => {
  const { setSelectedFlight } = useContext(ReservationContext);
  const navigate = useNavigate();

  const handleBook = () => {
    setSelectedFlight(flight);
    navigate("/booking");
  };

  return (
    <div className="flight-card">
      <h3>{flight.airline}</h3>
      <p>{flight.from} → {flight.to}</p>
      <p>Date: {flight.date}</p>
      <p>Price: ${flight.price}</p>
      <button onClick={handleBook}>Book</button>
    </div>
  );
};

export default FlightCard;
