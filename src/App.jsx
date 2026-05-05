import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home"; // move your current page into this
import ProductD from "./components/ProductD";
import ScrollToTop from "./components/ScrollToTop";
import ProductW from "./components/ProductW";

function App() {
  return (
    <Router>
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doors" element={<ProductD />} />
        <Route path="/windows" element={<ProductW/>}/>
      </Routes>
    </Router>
  );
}

export default App;
