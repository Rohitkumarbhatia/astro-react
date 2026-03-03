function Planets({ data }) {
  const planets = data.report.planetDetails.response;

  return (
    <div>
      <h4>Planets</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Planet</th>
            <th>House</th>
            <th>Zodiac</th>
             <th>Nakshatra</th>
              <th>Degre in Sign</th>            
            <th>Degree</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(planets)
            .filter((p) => typeof p === "object" && p.name)
            .map((planet, i) => (
              <tr key={i}>
                <td>
                    {planet.full_name}
                    {planet.retro && (
                        <span className="text-danger ms-1">(Retro)</span>
                    )}
                    </td>
                <td>{planet.house}</td>
                <td>{planet.zodiac}</td>
                <td>{planet.nakshatra} pada {planet.nakshatra_pada}</td>
                <td>{planet.local_degree?.toFixed(2)}</td>
                <td>{planet.global_degree?.toFixed(2)}</td>
                
                
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Planets;