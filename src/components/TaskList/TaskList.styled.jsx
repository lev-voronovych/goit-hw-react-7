import styled from "styled-components";

export const StyledTitle = styled.h1`
  font-family: "Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: #2a3a2b;
  text-align: center;
  margin: 0 0 16px;
`;

export const StyledInput = styled.input`
  width: 100%;
  max-width: 320px;
  padding: 10px 12px;
  font-size: 16px;
  border: 1px solid #b4b4b4;
  border-radius: 6px;
  background-color: #ffffff;
  color: #2a3a2b;

  &:focus {
    border-color: #97d865;
    box-shadow: 0 0 0 3px rgba(151, 216, 101, 0.18);
  }
`;

export const StyledList = styled.ul`
  margin: 0 auto;
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: center;
  gap: 15px;
`;

export const StyledItem = styled.li`
  padding: 10px 15px;
  border: 1px solid black;
  align-items: center;
  background-color: #f3ecc9;
`;

export const StyledText = styled.p`
  color: black;
  font-size: 300;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
`;

export const StyledAddBtn = styled.button`
  border-radius: 10px;
  background-color: #97d865;
  padding: 10px;
`;

export const StyledDeleteBtn = styled.button`
  border-radius: 10px;
  background-color: #eb7267;
  padding: 10px;
`;
