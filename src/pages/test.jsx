import React, { useState, useEffect } from 'react';

function Horloge() {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup
  }, []);

  return <h2>Il est {date.toLocaleTimeString()}.</h2>;
}

export default Horloge;