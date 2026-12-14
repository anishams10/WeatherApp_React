import { useState, useEffect } from "react";

function LiveDateTime() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ display: "flex",gap:'8px', alignItems: "center" }}>

      <p>
        {dateTime.toLocaleDateString("en-IN", {
          weekday: "long",
          day: "2-digit",
          month: "short"
        })}
      </p>

      <h2 style={{fontSize:'14px'}}>
        {dateTime.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
            hour12: true,
        })} 
      </h2>
    </div>
  );
}

export default LiveDateTime;