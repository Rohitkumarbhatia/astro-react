import React from "react";

function BirthDetails({ data, formData }) {

  const planetDetails = data.report.planetDetails.response;
  const panchang = data.report.planetDetails.response.panchang;

  const luckyNameStart = data.report.lucky_name_start || [];

  return (
    <div className="card shadow-sm p-4">

      <h4 className="mb-3">Birth Details</h4>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th style={{ width: "40%" }}>Title</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>

          <tr>
            <td>Dasha At Birth</td>
            <td>{planetDetails.birth_dasa}</td>
          </tr>

          <tr>
            <td>Current Dasa</td>
            <td>{planetDetails.current_dasa}</td>
          </tr>

          <tr>
            <td>Nakshatra</td>
            <td>{planetDetails.nakshatra}</td>
          </tr>

          <tr>
            <td>Ayanamsa</td>
            <td>
              {panchang.ayanamsa} ({panchang.ayanamsa_name})
            </td>
          </tr>

          <tr>
            <td>Day of Birth</td>
            <td>{panchang.day_of_birth}</td>
          </tr>

          <tr>
            <td>Day Lord</td>
            <td>{panchang.day_lord}</td>
          </tr>

          <tr>
            <td>Hora Lord</td>
            <td>{panchang.hora_lord}</td>
          </tr>

          <tr>
            <td>Sunrise</td>
            <td>{panchang.sunrise_at_birth}</td>
          </tr>

          <tr>
            <td>Sunset</td>
            <td>{panchang.sunset_at_birth}</td>
          </tr>

          <tr>
            <td>Karana</td>
            <td>{panchang.karana}</td>
          </tr>

          <tr>
            <td>Yoga</td>
            <td>{panchang.yoga}</td>
          </tr>

          <tr>
            <td>Tithi</td>
            <td>{panchang.tithi}</td>
          </tr>

          {/* FORM DATA */}
          <tr>
            <td>Name</td>
            <td>{formData.name}</td>
          </tr>

          <tr>
            <td>Date of Birth</td>
            <td>{formData.dob}</td>
          </tr>

          <tr>
            <td>Time of Birth</td>
            <td>{formData.tob}</td>
          </tr>

          <tr>
            <td>Place of Birth</td>
            <td>{formData.location}</td>
          </tr>

        </tbody>
      </table>

      {/* ================= Other Details ================= */}
      <h4 className="mt-5 mb-3">Other Details</h4>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th style={{ width: "40%" }}>Title</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>

          <tr>
            <td>Lucky Gem</td>
            <td>{planetDetails.lucky_gem}</td>
          </tr>

          <tr>
            <td>Lucky Number</td>
            <td>{planetDetails.lucky_num?.join(", ")}</td>
          </tr>

          <tr>
            <td>Lucky Colors</td>
            <td>{planetDetails.lucky_colors?.join(", ")}</td>
          </tr>

          <tr>
            <td>Lucky Letters</td>
            <td>{planetDetails.lucky_letters?.join(", ")}</td>
          </tr>

          <tr>
            <td>Baby Name Start</td>
            <td>{planetDetails.lucky_name_start?.join(", ")}</td>
          </tr>

        </tbody>
      </table>

    </div>
  );
}

export default BirthDetails;