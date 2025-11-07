import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Button from './Button';

const HeaderContainer = styled.header`
  background: white;
  padding: 12px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;
const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
`;
const SearchSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  max-width: 600px;
  margin: 0 20px;
`;
const LocationButton = styled(Button)`
  background: #e8f5e8;
  color: #28a745;
  border: 1px solid #28a745;
  padding: 8px 12px;
  font-size: 12px;
  white-space: nowrap;
`;
const CategoryButton = styled(Button)`
  background: #007bff;
  color: white;
  padding: 8px 12px;
  font-size: 12px;
  white-space: nowrap;
`;
const SearchInput = styled.input`
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  
  &:focus {
    border-color: #007bff;
  }
`;
const SearchButton = styled(Button)`
  background: #007bff;
  color: white;
  padding: 10px 16px;
  font-size: 16px;
`;
const IconSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;
const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background 0.2s ease;
  
  &:hover {
    background: #f8f9fa;
  }
`;
const IconImage = styled.div`
  width: 24px;
  height: 24px;
  background: #666;
  border-radius: 2px;
`;
const Header = () => {
  return (
    <HeaderContainer>
      <Logo to="/">
        <img 
          src="/assets/logo.png" 
          alt="Megatron Store Logo" 
          style={{ height: '100px' }} 
        />
      </Logo>
      
      <SearchSection>
        <LocationButton variant="secondary">📍 Delhi ▾</LocationButton>
        <CategoryButton variant="primary">All ▾</CategoryButton>
        <SearchInput placeholder="Search in Delhi • All" />
        <SearchButton variant="primary">🔎</SearchButton>
      </SearchSection>
      <IconSection>
        <IconButton>
          <IconImage title="Wishlist" />
        </IconButton>
        <IconButton>
          <IconImage title="My Orders" />
        </IconButton>
        <IconButton>
          <IconImage title="Cart" />
        </IconButton>
      </IconSection>
    </HeaderContainer>
  );
};
export default Header;