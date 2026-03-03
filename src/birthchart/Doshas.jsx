import React from "react";

function Doshas({ data }) {

  const manglik = data.report.manglikDosh.response;
  const papasamaya = data.report.papasamaya.response;

  return (
    <div>

      {/* ================= Manglik Dosh Section ================= */}
      <div className="card shadow-sm p-4 mb-4">

        <h5 className="fw-semibold">
          Manglik Dosh {manglik.score}
        </h5>

        <p className="mt-3 fw-semibold">Dosha Factors :-</p>

        <ul className="ps-3">
          {manglik.factors.map((factor, index) => (
            <li key={index} className="mb-2">
              {factor}
            </li>
          ))}
        </ul>

      </div>

      {/* ================= Papasamaya Points Section ================= */}
      <div className="card shadow-sm p-4">

        <h5 className="fw-semibold mb-3">Papasamaya Points</h5>

        <p><strong>Papa points by Rahu :</strong> {papasamaya.rahu_papa}</p>

        <p><strong>Papa points by Saturn :</strong> {papasamaya.saturn_papa}</p>

        <p><strong>Papa points by Mars :</strong> {papasamaya.mars_papa}</p>

        <p><strong>Papa points by Sun :</strong> {papasamaya.sun_papa}</p>

      </div>

    </div>
  );
}

export default Doshas;