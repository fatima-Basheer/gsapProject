import { useEffect, useRef, useState } from "react";
import About from "./components/About/About";
import Navbar from "./components/Navbar/Navbar";
import Header from "./components/Header/Header";
import Featured from "./components/Featured/Featured";
import "./App.css";
import Cursor from "./Cursor";

function App() {
  const [preLoader, setPreLoader] = useState(true);
  const [timer, setTimer] = useState(1);
  const id = useRef(null);

  const clear = () => {
    window.clearInterval(id.current);
    setPreLoader(false);
  };

  // Start timer
  useEffect(() => {
    id.current = window.setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(id.current);
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      clear();
    }
  }, [timer]);

  return (
    <>
      <Cursor />
      {preLoader ? (
        <div className="loader-wrapper absolute">
          <h1>Welcome</h1>
          <h2>Beautiful flowers</h2>
        </div>
      ) : (
        <div className="main-container" id="main-container">
          <Navbar />

          <Header />

          <About />
          <Featured />
      
        </div>
      )}
    </>
  );
}

export default App;
