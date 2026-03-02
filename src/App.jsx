import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import Login from "./pages/Login";
import FreeBirthChart from "./pages/FreeBirthChart";
import Marriage from "./pages/Marriage";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import Register from "./pages/Register";
import PdfViewer from "./pages/PdfViewer";

function Home() {
  return <h2>Home Page</h2>;
}

function Services() {
  return <h2>Services Page</h2>;
}

function App() {
  return (
    <>
      <Header />

      <main style={{ minHeight: "80vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/view-report" element={<PdfViewer />} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />

          <Route
            path="/free-birth-chart"
            element={
              <ProtectedRoute>
                <FreeBirthChart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/marriage"
            element={
              <ProtectedRoute>
                <Marriage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;