import React, { useState } from 'react';
import styled from 'styled-components';
import Card from './Card';
import Button from './Button';
const OffersContainer = styled.section`
  padding: 40px 20px;
  background: white;
`;
const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto 32px auto;
`;
const SectionTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0;
  text-align: left;
`;
const OffersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
`;
const GridContainer = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
`;
const ArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 24px;
  color: #333;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  transition: all 0.2s ease;

  &:hover {
    background-color: #f8f8f8;
    transform: translateY(-50%) scale(1.05);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0;
    pointer-events: none;
  }
  
  &.prev { left: -22px; }
  &.next { right: -22px; }
`;
const OfferCard = styled(Card)`
  position: relative;
  overflow: hidden;
`;
const OfferImage = styled.div`
  width: 100%;
  height: 160px;
  position: relative;
  overflow: hidden;
`;
const OfferActualImage = styled.img`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  object-fit: cover;
`;
const OfferBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: #ff6b35;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  z-index: 10;
`;
const offers = [
  { title: '10% off on Electronics', description: 'Get 10% off on all electronics products', image: '/assets/electronics.jpg', badge: '10%'},
  { title: '5% off on Dell XPS', description: 'Special discount on Dell XPS 13', image: '/assets/dellxps.jpg', badge: '5%'},
  { title: '15% off on Mobiles', description: 'Enjoy 15% discount on selected mobiles', image: '/assets/mobiles.jpg', badge: '15%'},
  { title: '20% off on Shoes', description: 'Step out in style with 20% off on shoes', image: '/assets/shoes.jpg', badge: '20%'},
  { title: 'Buy 1 Get 1 Free - Accessories', description: 'Get an extra accessory free on purchase', image: '/assets/accessories.jpg', badge: 'BOGO'},
  { title: 'Free Shipping on Orders Above ₹399', description: 'Enjoy free shipping on all orders above ₹999', image: '/assets/freeshipping.jpg', badge: 'FREE' }
];
const ITEMS_PER_PAGE = 4;
const SpecialOffers = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(offers.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const currentOffers = offers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const goToPrevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));
  };
  const goToNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages - 1));
  };
  return (
    <OffersContainer>
      <SectionHeader>
        <SectionTitle>Special Offers</SectionTitle>
      </SectionHeader>
      <GridContainer>
        <ArrowButton className="prev" onClick={goToPrevPage} disabled={currentPage === 0}>
          ‹
        </ArrowButton>
        <OffersGrid>
          {currentOffers.map((offer, index) => (
            <OfferCard key={index}>
              <OfferImage>
                <OfferActualImage src={offer.image} alt={offer.title} />
                <OfferBadge>{offer.badge}</OfferBadge>
              </OfferImage>
              <div style={{ padding: '16px' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '600' }}>
                  {offer.title}
                </h3>
                <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#666' }}>
                  {offer.description}
                </p>
                <Button variant="primary" style={{ width: '100%' }}>
                  Shop Now
                </Button>
              </div>
            </OfferCard>
          ))}
        </OffersGrid>
        <ArrowButton className="next" onClick={goToNextPage} disabled={currentPage >= totalPages - 1}>
          ›
        </ArrowButton>
      </GridContainer>
    </OffersContainer>
  );
};
export default SpecialOffers;