import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ReservationContext } from "../context/ReservationContext";
import "../styles/homepage.css";

const HomePage = () => {
  const { setSearchData } = useContext(ReservationContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ from: "", to: "", date: "", passengers: 1 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchData(form);
    navigate("/flights");
  };

  return (
    <div className="home">
      <h1>Welcome to AirReserve</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input name="from" placeholder="From" onChange={handleChange} required />
        <input name="to" placeholder="To" onChange={handleChange} required />
        <input type="date" name="date" onChange={handleChange} required />
        <input type="number" name="passengers" min="1" onChange={handleChange} />
        <button type="submit">Search Flights</button>
      </form>
    </div>
  );
};

export default HomePage;
