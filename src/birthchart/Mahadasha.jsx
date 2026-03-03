import React, { useState } from "react";

function Mahadasha({ data }) {

  const maha = data.report.mahaDasha.response;
  const antar = data.report.antarDasha.response;

  const mahaPlanets = maha.mahadasha;
  const mahaEndDates = maha.mahadasha_order;

  const antarPlanets = antar.antardashas;
  const antarEndDates = antar.antardasha_order;

  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div>

      <h4 className="mb-4">Mahadashas & Antardashas</h4>

      <div className="position-relative">

        {/* ================= MAHADASHA TABLE ================= */}
        <div className="card shadow-sm p-3">

          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Planet</th>
                <th>MahaDasha (End date)</th>
              </tr>
            </thead>

            <tbody>
              {mahaPlanets.map((planet, index) => (
                <tr
                  key={index}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  style={{
                    cursor: "pointer",
                    background:
                      hoverIndex === index
                        ? "#e9f2ff"
                        : "transparent"
                  }}
                >
                  <td>{planet}</td>
                  <td>{mahaEndDates[index]} ➤</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

        {/* ================= FLOATING ANTARDASHA TABLE ================= */}
        {hoverIndex !== null && (
          <div
            className="card shadow-lg p-3"
            style={{
              position: "absolute",
              top: "60px",
              left: "55%",
              width: "450px",
              zIndex: 1000,
              background: "#fff"
            }}
          >
            <table className="table table-bordered align-middle mb-0">

              <thead className="table-light">
                <tr>
                  <th>Antardasha Planet</th>
                  <th>End Dates</th>
                </tr>
              </thead>

              <tbody>
                {antarPlanets[hoverIndex].map((planet, i) => (
                  <tr key={i}>
                    <td>{planet}</td>
                    <td>{antarEndDates[hoverIndex][i]}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  );
}

export default Mahadasha;