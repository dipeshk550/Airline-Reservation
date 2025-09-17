import { Link } from "react-router-dom";
import "../styles/header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">✈️ AirReserve</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/flights">Flights</Link>
        <Link to="/booking">Booking</Link>
      </nav>
    </header>
  );
};

export default Header;
