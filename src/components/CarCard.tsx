import React from "react";
import { Car } from "../models/Car";

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const handleStart = () => {
    car.start();
    alert("Car engine started!");
  };

  return (
    <div className="car-card">
      <h2>
        {car.make} {car.model}
      </h2>
      <p>Year: {car.year}</p>
      <button onClick={handleStart}>Start Engine</button>
    </div>
  );
};

export default CarCard;
