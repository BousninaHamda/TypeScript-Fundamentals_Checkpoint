import React from "react";
import CarCard from "./components/CarCard";
import { Car } from "./models/Car";
import "./index.css";

const App: React.FC = () => {
  const myCar = new Car("Toyota", "Corolla", 2023);

  return (
    <div className="app">
      <h1>My Car</h1>
      <CarCard car={myCar} />
    </div>
  );
};

export default App;
