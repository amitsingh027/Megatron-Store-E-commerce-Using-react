import React, { useState } from 'react';
import styled from 'styled-components';
import Card from './Card';
import Button from './Button';
const ProductsContainer = styled.section`
  padding: 40px 20px;
  background: #f8f9fa;
`;
const SectionTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin: 0 auto 32px auto;
  text-align: left;
  max-width: 1200px;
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
    pointer-events: none; /* Hides and disables the button */
  }
  
  &.prev { left: -22px; }
  &.next { right: -22px; }
`;
const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
`;
const ProductImage = styled.div`
  width: 100%;
  height: 200px;
  position: relative;
  overflow: hidden;
  background: #e9ecef;
  border-radius: 8px 8px 0 0;
`;
const ProductActualImage = styled.img`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  object-fit: cover;
`;
const ProductCard = styled(Card)`
  text-align: center;
`;
const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
`;
const ProductPrice = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #007bff;
  margin: 0 0 16px 0;
`;
const ViewButton = styled(Button)`
  width: 100%;
  background: #007bff;
  color: white;
  padding: 10px;
  font-weight: 600;
`;
const products = [
  { name: 'Georgette Saree', price: '₹499', image: '/assets/saree.jpg' },
  { name: 'Gold Jewel Set', price: '₹323', image: '/assets/jewellery.jpg' },
  { name: 'iPhone 15', price: '₹79,999', image: '/assets/iphone15.jpg' },
  { name: 'Samsung Galaxy S23', price: '₹59,999', image: '/assets/samsung_s23.jpg' },
  { name: 'Dell XPS 13', price: '₹1,19,999', image: '/assets/dell_xps13.jpg' },
  { name: "Men's Kurta Set", price: '₹2,499', image: '/assets/kurta.jpg' },
  { name: 'Sports Sneakers', price: '₹2,999', image: '/assets/shoes.jpg' },
  { name: 'Designer Handbag', price: '₹3,499', image: '/assets/handbag.jpg' },
];
const ITEMS_PER_PAGE = 4;
const PopularProducts = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const currentProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const goToPrevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));
  };
  const goToNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages - 1));
  };
  return (
    <ProductsContainer>
      <SectionTitle>Popular Products</SectionTitle>
      {}
      <GridContainer>
        <ArrowButton className="prev"  onClick={goToPrevPage} disabled={currentPage === 0}>
          ‹
        </ArrowButton>
        <ProductsGrid>
          {currentProducts.map((product, index) => (
            <ProductCard key={index}>
              <ProductImage>
              <ProductActualImage src={product.image} alt={product.name} />
              </ProductImage>
              <div style={{ padding: '16px' }}>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price}</ProductPrice>
               <ViewButton>View</ViewButton>
              </div>
            </ProductCard>
          ))}
        </ProductsGrid>
        <ArrowButton className="next" onClick={goToNextPage} disabled={currentPage >= totalPages - 1}>
          ›
        </ArrowButton>
      </GridContainer>
    </ProductsContainer>
  );
};
export default PopularProducts;