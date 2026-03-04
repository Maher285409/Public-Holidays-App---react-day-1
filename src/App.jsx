import { useState, useEffect } from "react";

function App() {
  const [holidays, setHolidays] = useState([]);

  useEffect(() => {
    fetch("https://date.nager.at/api/v3/PublicHolidays/2024/US")
    .then((res) => res.json())
    .then((data) => setHolidays(data));

  }, []);

  return (
    <div>
      <h1>Public Holidays</h1>

      <ul>
        {holidays.map((holiday) => (
          <li key={holiday.date}>{holiday.localName}</li>
        ))}
      </ul>
    </div>
  )
}

export default App;