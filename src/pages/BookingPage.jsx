import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ReservationContext } from "../context/ReservationContext";
import SeatGrid from "../components/SeatGrid";
import "../styles/bookingpage.css";

const BookingPage = () => {
  const { selectedFlight, setPassengerInfo, setBookingDetails } = useContext(ReservationContext);
  const [form, setForm] = useState({ name: "", email: "", passport: "" });
  const [seat, setSeat] = useState(null);
  const navigate = useNavigate();

  if (!selectedFlight) return <p>Please select a flight first.</p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setPassengerInfo(form);
    setBookingDetails({ flight: selectedFlight, passenger: form, seat });
    navigate("/confirmation");
  };

  return (
    <div className="booking">
      <h2>Booking for {selectedFlight.airline}</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <input name="name" placeholder="Full Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input name="passport" placeholder="Passport Number" onChange={handleChange} required />
        <h3>Select Seat</h3>
        <SeatGrid onSelect={setSeat} />
        <button type="submit" disabled={!seat}>Confirm Booking</button>
      </form>
    </div>
  );
};

export default BookingPage;
