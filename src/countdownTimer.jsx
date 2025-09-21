import { useState, useEffect } from "react";

function CountdownTimer() {
  const [time, setTime] = useState(10);
  const [counting, setCounting] = useState(false);

  useEffect(() => {
    let interval = null;

    if (counting && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    } else if (time === 0) {
      setCounting(false);
      setTime(10);
    }

    return () => clearInterval(interval);
  }, [counting, time]);

  const toggle = () => {
    setCounting(!counting);
  };

  const reset = () => {
    setCounting(false);
    setTime(10);
  };

  return (
    <>
      <div>
        <h1>Осталось {time} секунд</h1>
        <button onClick={toggle}>{counting ? "stop" : "start"}</button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
}

export default CountdownTimer;
