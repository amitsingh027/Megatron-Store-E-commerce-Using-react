import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Button from './Button';

const DealContainer = styled.section`
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
`;

const DealHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const DealTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  margin: 0;
`;

const Timer = styled.div`
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 18px;
  font-weight: 600;
  backdrop-filter: blur(10px);
`;

const DiscountText = styled.div`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const ViewAllButton = styled(Button)`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid white;
  padding: 12px 24px;
  font-weight: 600;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: white;
    color: #667eea;
  }
`;

const DealOfTheDay = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 12,
    seconds: 33
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => time.toString().padStart(2, '0');

  return (
    <DealContainer>
      <DealHeader>
        <DealTitle>Deal of the Day</DealTitle>
        <Timer>
          ⏰ {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
        </Timer>
      </DealHeader>
      <DiscountText>Up to 60% off</DiscountText>
      <ViewAllButton>View all</ViewAllButton>
    </DealContainer>
  );
};

export default DealOfTheDay;

