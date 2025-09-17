import { createContext, useState } from "react";

export const ReservationContext = createContext();

export const ReservationProvider = ({ children }) => {
  const [searchData, setSearchData] = useState({});
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengerInfo, setPassengerInfo] = useState({});
  const [bookingDetails, setBookingDetails] = useState({});

  return (
    <ReservationContext.Provider value={{
      searchData, setSearchData,
      selectedFlight, setSelectedFlight,
      passengerInfo, setPassengerInfo,
      bookingDetails, setBookingDetails
    }}>
      {children}
    </ReservationContext.Provider>
  );
};
