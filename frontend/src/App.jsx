import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ArtisanProfile from "./pages/ArtisanProfile";
import ProductPage from "./pages/ProductPage";
import AdminUpload from "./pages/AdminUpload";

function App() {
  return (
    <Router>
      <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#eee" }}>
        <Link to="/">Home</Link>
        <Link to="/artisan">Artisan Profile</Link>
        <Link to="/product">Product Page</Link>
        <Link to="/admin-upload">Admin Upload</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artisan" element={<ArtisanProfile />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/admin-upload" element={<AdminUpload />} />
      </Routes>
    </Router>
  );
}

export default App;

