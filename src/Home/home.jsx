import React, { useEffect, useState } from "react";
import {
  Containerr,
  TimerText,
  ButtonGroup,
  Btn,
  ModeToggle,
} from "./home.style.js";

const HomeComponent = () => {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [running, setRunning] = useState(false);
  const [darkk, setDarkk] = useState(true); // Dark / Light mode

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds++;
        if (seconds === 60) {
          seconds = 0;
          minutes++;
        }
        if (minutes === 60) {
          minutes = 0;
          hours++;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setTime({ hours: 0, minutes: 0, seconds: 0 });
  };

  return (
    <Containerr darkk={darkk}>
      <h1>Time Tracker</h1>
      <ModeToggle onClick={() => setDarkk(!darkk)}>
        {darkk ? "☀ Light" : "🌙 Dark"}
      </ModeToggle>
      <TimerText>
        {String(time.hours).padStart(2, "0")} :
        {String(time.minutes).padStart(2, "0")} :
        {String(time.seconds).padStart(2, "0")}
      </TimerText>
      <ButtonGroup>
        <Btn onClick={start}>Start</Btn>
        <Btn onClick={stop}>Stop</Btn>
        <Btn onClick={reset}>Reset</Btn>
      </ButtonGroup>
    </Containerr>
  );
};

export default HomeComponent;
