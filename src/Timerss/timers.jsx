import React, { useEffect, useState } from "react";
import {
  Container,
  TimerText,
  ButtonGroup,
  Btn,
  ModeToggle,
  InputRow,
  Input,
} from "./timers.js";

const TimerComponent = () => {
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [dark, setDark] = useState(true);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  useEffect(() => {
    if (!running || totalSeconds <= 0) return;

    const interval = setInterval(() => {
      setTotalSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running, totalSeconds]);

  const start = () => {
    if (totalSeconds > 0) setRunning(true);
  };

  const stop = () => setRunning(false);

  const reset = () => {
    setRunning(false);
    setTotalSeconds(0);
  };

  return (
    <Container dark={dark}>
      <h1>Countdown Pro</h1>
      <ModeToggle onClick={() => setDark(!dark)}>
        {dark ? "☀ Light" : "🌙 Dark"}
      </ModeToggle>

      {/* Input → vaqt kiritish */}
      <InputRow>
        <Input
          type="number"
          placeholder="Soat"
          onChange={(e) =>
            setTotalSeconds((prev) => e.target.value * 3600 + (prev % 3600))
          }
        />
        <Input
          type="number"
          placeholder="Daqiqa"
          onChange={(e) =>
            setTotalSeconds(
              (prev) => hours * 3600 + e.target.value * 60 + seconds
            )
          }
        />
        <Input
          type="number"
          placeholder="Soniya"
          onChange={(e) =>
            setTotalSeconds(
              (prev) => hours * 3600 + minutes * 60 + Number(e.target.value)
            )
          }
        />
      </InputRow>

      <TimerText>
        {String(hours).padStart(2, "0")} :{String(minutes).padStart(2, "0")} :
        {String(seconds).padStart(2, "0")}
      </TimerText>

      <ButtonGroup>
        <Btn onClick={start}>Start</Btn>
        <Btn onClick={stop}>Stop</Btn>
        <Btn onClick={reset}>Reset</Btn>
      </ButtonGroup>
    </Container>
  );
};

export default TimerComponent;
