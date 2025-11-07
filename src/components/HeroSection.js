import React from 'react';
import styled from 'styled-components';
import Button from './Button';

const HeroContainer = styled.section`
  background: linear-gradient(135deg, #007bff, #00d4aa);
  padding: 80px 20px;
  text-align: center;
  color: white;
`;
const HeroTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 24px 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    font-size: 28px;
  }
`;
const HeroButton = styled(Button)`
  background: #ff6b35;
  color: white;
  padding: 12px 32px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(255, 107, 53, 0.4);
  }
`;
const HeroSection = () => {
  return (
    <HeroContainer>
      <HeroTitle>Fastest to Delhi: Essentials under ₹499</HeroTitle>
      <HeroButton variant="orange">Shop Now</HeroButton>
    </HeroContainer>
  );
};
export default HeroSection;

