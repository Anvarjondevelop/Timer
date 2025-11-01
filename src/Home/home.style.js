import styled from "styled-components";

export const Containerr = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  transition: 0.4s ease;
  background: ${({ darkk }) => (darkk ? "#a3333a" : "#f3f3f3")};
  color: ${({ darkk }) => (darkk ? "#fff" : "#111")};
`;

export const ModeToggle = styled.button`
  position: absolute;
  top: 25px;
  right: 25px;
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  background: #444;
  color: #fff;
  transition: 0.3s;

  &:hover {
    background: #666;
  }
`;

export const TimerText = styled.h1`
  font-size: 60px;
  letter-spacing: 2px;
  margin-bottom: 35px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 14px;
`;

export const Btn = styled.button`
  padding: 10px 24px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 18px;
  transition: 0.3s;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  color: inherit;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;
