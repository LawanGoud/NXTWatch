import styled from "styled-components";

/* Page wrapper — center + gentle padding on mobile */
export const LoginPage = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f9f9f9;
  padding: 28px; /* gives breathing room on small screens */

  @media (min-width: 768px) {
    padding: 40px;
  }
`;

/* Card — larger on desktop, medium on tablet, compact on mobile */
export const LoginCard = styled.div`
  width: 92%;
  max-width: 560px; /* absolute max so it never becomes too wide */
  background-color: white;
  padding: 36px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(2, 6, 23, 0.08);
  display: flex;
  flex-direction: column;
  gap: 22px;

  @media (min-width: 768px) {
    max-width: 480px;
    padding: 40px;
    gap: 20px;
  }

  @media (min-width: 1024px) {
    max-width: 560px; /* big desktop */
    padding: 48px;
    gap: 24px;
  }
`;

/* Logo — bigger on larger screens */
export const Logo = styled.img`
  width: 170px;
  margin: 0 auto;

  @media (min-width: 768px) {
    width: 200px;
  }

  @media (min-width: 1024px) {
    width: 220px;
  }
`;

/* Form container */
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

/* Input container and label */
export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 13px;
  color: #475569;
  font-weight: 600;

  @media (min-width: 768px) {
    font-size: 14px;
  }
`;

/* Input — taller and larger font on bigger screens */
export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  color: #1e293b;

  @media (min-width: 768px) {
    padding: 14px 16px;
    font-size: 16px;
  }

  @media (min-width: 1024px) {
    padding: 16px 18px;
    font-size: 17px;
  }
`;

/* Checkbox row */
export const CheckboxContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  label {
    font-size: 14px;
  }
`;

/* Big button on desktop, full width on mobile */
export const LoginButton = styled.button`
  width: 100%;
  padding: 12px 14px;
  background-color: #2563eb;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  font-weight: 700;

  &:hover {
    background-color: #1f4fd8;
  }

  @media (min-width: 768px) {
    padding: 14px 16px;
    font-size: 17px;
  }

  @media (min-width: 1024px) {
    padding: 16px 18px;
    font-size: 18px;
  }
`;

/* Error message */
export const ErrorMessage = styled.p`
  color: #ff0b37;
  font-size: 14px;
  margin-top: -6px;
`;
