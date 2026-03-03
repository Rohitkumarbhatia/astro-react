import { useState } from "react";
import { useSelector } from "react-redux";
import api from "../api/axios";
import axios from "axios";
import bannerImage from "../assets/images/birth-chart.jpg";

import BirthDetails from "../birthchart/Details";
import Planets from "../birthchart/Planets";
import Mahadasha from "../birthchart/Mahadasha";
import Ashtakvarga from "../birthchart/Ashtakvarga";
import Doshas from "../birthchart/Doshas";
import Prediction from "../birthchart/Prediction";

function FreeBirthChart() {

  const { user } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("birth");

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    tob: "",
    location: "",
    latitude: "",
    longitude: "",
    language: "en",
  });

  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState("");

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= LOCATION AUTOCOMPLETE ================= */
  const handleLocationChange = async (e) => {
    const value = e.target.value;

    setFormData({
      ...formData,
      location: value,
    });

    if (value.length > 2) {
      try {
        const res = await axios.get(
          "https://nominatim.openstreetmap.org/search",
          {
            params: {
              q: value,
              format: "json",
              addressdetails: 1,
              limit: 5,
            },
          }
        );
        setSuggestions(res.data);
      } catch {
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  /* ================= SELECT LOCATION ================= */
  const selectLocation = (place) => {
    setFormData({
      ...formData,
      location: place.display_name,
      latitude: place.lat,
      longitude: place.lon,
    });
    setSuggestions([]);
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResponseData(null);

    try {
      const res = await api.post("/api/free-birth-chart", {
        ...formData,
        user_id: user?.id,   // Pass logged user id
      });

      setResponseData(res.data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div>

      {/* ================= FULL WIDTH BANNER ================= */}
      <div className="position-relative">
        <img
          src={bannerImage}
          alt="Birth Chart Banner"
          className="w-100"
          style={{
            height: "500px",
            objectFit: "cover",
          }}
        />
      </div>

      <div className="container my-5">

        {/* Page Heading */}
        <div className="text-center mb-4">
          <h1 className="fw-bold text-danger">
            Create Your Free Online Kundali
          </h1>
          <p className="text-muted">
            Get detailed guidance on career, marriage, wealth & more.
          </p>
        </div>

        {/* ================= FORM CARD ================= */}
        <div className="card shadow p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Kundli Details</h3>

            <div className="d-flex align-items-center gap-2">
              <label className="fw-semibold mb-0">Languages</label>
              <select
                name="language"
                className="form-select form-select-sm"
                style={{ width: "140px" }}
                value={formData.language}
                onChange={handleChange}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                onChange={handleChange}
                required
              />
            </div>

            {/* DOB & TOB */}
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Time of Birth</label>
                <input
                  type="time"
                  name="tob"
                  className="form-control"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="mb-3 position-relative">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                value={formData.location}
                onChange={handleLocationChange}
                placeholder="Enter city"
                autoComplete="off"
                required
              />

              {suggestions.length > 0 && (
                <ul
                  className="list-group position-absolute w-100 shadow"
                  style={{ zIndex: 1000 }}
                >
                  {suggestions.map((place, index) => (
                    <li
                      key={index}
                      className="list-group-item list-group-item-action"
                      onClick={() => selectLocation(place)}
                      style={{ cursor: "pointer" }}
                    >
                      {place.display_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              className="btn btn-warning"
              disabled={loading}
            >
              {loading ? "Generating..." : "Get Kundli"}
            </button>

          </form>
        </div>

        {/* ================= PDF DISPLAY ================= */}
        {/* <div className="pdf-file mt-5">
          {responseData?.pdf_url && (
            <iframe
              src={responseData.pdf_url}
              width="100%"
              height="900px"
              title="Kundli PDF"
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
              }}
            ></iframe>
          )}
        </div> */}
        {responseData && (
    <div className="mt-5">

    {/* Chart */}
        <div className="text-center mb-4">
          {/* <img
            src={responseData.chart_png}
            alt="Chart"
            className="img-fluid"
          /> */}
          <div
          dangerouslySetInnerHTML={{
            __html: responseData.chart_svg
          }}
          className="img-fluid"
        />
          <h4 className="mt-3">Lagna Chart</h4>
        </div>
        

        {/* Tabs */}
        <ul className="nav nav-tabs mb-4">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "birth" ? "active" : ""}`}
              onClick={() => setActiveTab("birth")}
            >
              Birth Details
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "planets" ? "active" : ""}`}
              onClick={() => setActiveTab("planets")}
            >
              Planets
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "mahadasha" ? "active" : ""}`}
              onClick={() => setActiveTab("mahadasha")}
            >
              Mahadasha
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "ashtakvarga" ? "active" : ""}`}
              onClick={() => setActiveTab("ashtakvarga")}
            >
              Ashtakvarga
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "doshas" ? "active" : ""}`}
              onClick={() => setActiveTab("doshas")}
            >
              Doshas
            </button>
          </li>

          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "prediction" ? "active" : ""}`}
              onClick={() => setActiveTab("prediction")}
            >
              Prediction
            </button>
          </li>
        </ul>

        {/* Render Child Component */}
        <div className="card p-4 shadow-sm">

          {activeTab === "birth" && (
            <BirthDetails 
              data={responseData} 
              formData={formData} 
            />
          )}

          {activeTab === "planets" && (
            <Planets data={responseData} />
          )}

          {activeTab === "mahadasha" && (
            <Mahadasha data={responseData} />
          )}

          {activeTab === "ashtakvarga" && (
            <Ashtakvarga data={responseData} />
          )}

          {activeTab === "doshas" && (
            <Doshas data={responseData} />
          )}

          {activeTab === "prediction" && (
            <Prediction data={responseData} />
          )}

        </div>

      </div>
    )}

      </div>
    </div>
  );
}

export default FreeBirthChart;