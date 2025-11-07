import React from 'react';
import styled from 'styled-components';

const StyledCard = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const CardContent = styled.div`
  padding: 16px;
`;

const CardTitle = styled.h3`
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

const CardDescription = styled.p`
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #666;
  line-height: 1.4;
`;
const CardPrice = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
`;

const Card = ({ image, title, description, price, children }) => {
  return (
    <StyledCard>
      {image && <CardImage src={image} alt={title} />}
      <CardContent>
        {title && <CardTitle>{title}</CardTitle>}
        {description && <CardDescription>{description}</CardDescription>}
        {price && <CardPrice>{price}</CardPrice>}
        {children}
      </CardContent>
    </StyledCard>
  );
};

export default Card;

