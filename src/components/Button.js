import React from 'react';
import styled from 'styled-components';
const StyledButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    opacity: 0.9;
  }
  
  ${props => props.variant === 'primary' && `
    background: linear-gradient(135deg, #007bff, #0056b3);
    color: white;
  `}
  
  ${props => props.variant === 'secondary' && `
    background: #f8f9fa;
    color: #333;
    border: 1px solid #dee2e6;
  `}
  
  ${props => props.variant === 'orange' && `
    background: #ff6b35;
    color: white;
  `}
  
  ${props => props.variant === 'category' && `
    background: white;
    color: #333;
    border: 1px solid #dee2e6;
    padding: 10px 20px;
    margin: 0 5px;
    border-radius: 20px;
    font-size: 12px;
  `}
`;

const Button = ({ children, variant = 'primary', onClick, ...props }) => {
  return (
    <StyledButton variant={variant} onClick={onClick} {...props}>
      {children}
    </StyledButton>
  );
};

export default Button;

