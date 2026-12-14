
import { createContext, useState } from "react";

export const CityContext = createContext();

function CityProvider({ children }) {

  const [selectedCity, setSelectedCity] = useState({
    name: "Tiruchirappalli",
    admin1: "Tamil Nadu",
    country: "India",
    latitude: 10.7905,
    longitude: 78.7047
  });

  return (
    <CityContext.Provider value={{ selectedCity, setSelectedCity }}>
      {children}
    </CityContext.Provider>
  );
}

export default CityProvider;  