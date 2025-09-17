import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ReservationProvider } from "./context/ReservationContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import FlightsPage from "./pages/FlightsPage";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import "./styles/global.css";

function App() {
  return (
    <ReservationProvider>
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/flights" element={<FlightsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </ReservationProvider>
  );
}

export default App;
