import { useContext, useEffect, useState } from "react";
import { ReservationContext } from "../context/ReservationContext";
import FlightCard from "../components/FlightCard";
import "../styles/flightspage.css";

const FlightsPage = () => {
  const { searchData } = useContext(ReservationContext);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setFlights([
        { id: 1, airline: "Nepal Airlines", from: searchData.from, to: searchData.to, date: searchData.date, price: 250 },
        { id: 2, airline: "Qatar Airways", from: searchData.from, to: searchData.to, date: searchData.date, price: 320 }
      ]);
      setLoading(false);
    }, 1000);
  }, [searchData]);

  if (loading) return <p>Loading flights...</p>;

  return (
    <div className="flights">
      <h2>Available Flights</h2>
      <div className="flight-list">
        {flights.map(flight => <FlightCard key={flight.id} flight={flight} />)}
      </div>
    </div>
  );
};

export default FlightsPage;
