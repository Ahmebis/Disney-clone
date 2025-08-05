import { useState } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import Slider from "./Slider/Slider";
import ProductionHouse from "./Components/Header/Production/ProductionHouse";
import GenreMovie from "./Components/Header/GenreMovie";
import GenersList from "./Components/Header/Constant/GenersList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="">
      <Header />
      <Slider />
      <ProductionHouse />

      <GenersList />
    </div>
  );
}

export default App;
