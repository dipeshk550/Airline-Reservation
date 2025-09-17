import { useContext } from "react";
import { ReservationContext } from "../context/ReservationContext";
import "../styles/confirmation.css";

const ConfirmationPage = () => {
  const { bookingDetails } = useContext(ReservationContext);

  if (!bookingDetails.flight) return <p>No booking found.</p>;

  return (
    <div className="confirmation">
      <h2>Booking Confirmation</h2>
      <p><strong>Airline:</strong> {bookingDetails.flight.airline}</p>
      <p><strong>Route:</strong> {bookingDetails.flight.from} → {bookingDetails.flight.to}</p>
      <p><strong>Date:</strong> {bookingDetails.flight.date}</p>
      <p><strong>Passenger:</strong> {bookingDetails.passenger.name}</p>
      <p><strong>Email:</strong> {bookingDetails.passenger.email}</p>
      <p><strong>Passport:</strong> {bookingDetails.passenger.passport}</p>
      <p><strong>Seat:</strong> {bookingDetails.seat}</p>
      <h3>Thank you for booking with AirReserve!</h3>
    </div>
  );
};

export default ConfirmationPage;
