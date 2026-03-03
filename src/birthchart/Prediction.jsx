import React from "react";

function Prediction({ data }) {

  const predictions = data.report.aiMonthPrediction.response;

  return (
    <div>

      <h4 className="mb-4">Prediction</h4>

      <div className="row">

        {predictions.map((item, index) => (

          <div className="col-md-6 mb-4" key={index}>

            <div className="card shadow-sm p-4 h-100">

              <h6 className="fw-bold mb-3">
                {item.verbal_location}
              </h6>

              <p>
                <strong>Lord Considered :</strong>{" "}
                {item.lord_of_zodiac}
              </p>

              <p>
                <strong>Lord Current Zodiac Position :</strong>{" "}
                {item.current_zodiac}
              </p>

              <p>
                <strong>Lord of Zodiac :</strong>{" "}
                {item.lord_of_zodiac}
              </p>

              <p>
                <strong>Strength :</strong>{" "}
                <span
                  className={
                    item.lord_strength === "Debilitated"
                      ? "text-danger fw-bold"
                      : "text-primary fw-semibold"
                  }
                >
                  {item.lord_strength}
                </span>
              </p>

              <h6 className="mt-3 fw-bold">Predictions</h6>

              <p className="mb-0">
                {item.personalised_prediction}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Prediction;