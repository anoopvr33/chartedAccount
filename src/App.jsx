import "./App.css";
import { Routes, Route } from "react-router-dom";
import ImageUpload from "./components/ImageUpload";
import Home from "./Pages/Home";

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/image" element={<ImageUpload />}></Route>
        <Route path="/" element={<Home />}></Route>
      </Routes>
    </div>
  );
}

export default App;
