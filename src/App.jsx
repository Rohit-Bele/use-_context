import { useState } from "react";
import "./App.css";
import Home from "./pages/Home.jsx";
import userContext from "./userContext.jsx";

function App() {
  const [name, setName] = useState("intial value");

  return (
    <userContext.Provider value={{ name, setName }}>
      <Home />
    </userContext.Provider>
  );
}

export default App;
