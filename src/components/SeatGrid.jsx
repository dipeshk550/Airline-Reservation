import { useState } from "react";
import "../styles/seatgrid.css";

const SeatGrid = ({ onSelect }) => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const seats = Array.from({ length: 20 }, (_, i) => i + 1);

  const handleSelect = (seat) => {
    setSelectedSeat(seat);
    onSelect(seat);
  };

  return (
    <div className="seat-grid">
      {seats.map(seat => (
        <div
          key={seat}
          className={`seat ${selectedSeat === seat ? "selected" : ""}`}
          onClick={() => handleSelect(seat)}
        >
          {seat}
        </div>
      ))}
    </div>
  );
};

export default SeatGrid;
