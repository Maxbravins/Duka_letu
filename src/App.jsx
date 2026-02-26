import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Homepage";
import Products from "./Components/Products";
import Contact from "./Components/Contact";

function App() {
  return (
  <div>
    <h1 className="heading text-3xl font-bold text-center py-4">Dukaletu</h1>
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  </div>
  );
}

export default App;
