import React from "react";

function Ashtakvarga({ data }) {

  const ashtak = data.report.ashtakvarga.response;

  const order = ashtak.ashtakvarga_order;     // row names
  const points = ashtak.ashtakvarga_points;   // matrix
  const ashtakvargatotals = ashtak.ashtakvarga_total;   // matrix

  const columns = [
    "Sun",
    "Moon",
    "Mars",
    "Mercury",
    "Jupiter",
    "Venus",
    "Saturn",
    "Total"
  ];

  return (
    <div className="card shadow-sm p-4">

      <h4 className="mb-4">Ashtakvarga</h4>

      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">

          <thead className="table-light">
            <tr>
              <th>Zodiacs</th>
              {columns.map((col, i) => (
                <th key={i}>{col}</th>
              ))}
              <th></th>
            </tr>
          </thead>

          <tbody>
            {order.map((rowName, rowIndex) => {

              const rowData = points[rowIndex].slice(0, 8); 
              // take first 8 columns

              const total = rowData.reduce((sum, val) => sum + val, 0);

              return (
                <tr key={rowIndex}>
                  <td className="fw-semibold text-start">
                    {rowName}
                  </td>

                  {rowData.map((value, colIndex) => (
                    <td key={colIndex}>{value}</td>
                  ))}

                  <td className="fw-bold bg-light">
                    {ashtakvargatotals[rowIndex]}
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Ashtakvarga;