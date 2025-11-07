import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Button from './Button';

const CategoryContainer = styled.section`
  padding: 20px;
  background: #f8f9fa;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const CategoryLink = styled(Link)`
  text-decoration: none;
`;

const CategoryButton = styled(Button)`
  background: white;
  color: #333;
  border: 1px solid #dee2e6;
  padding: 12px 24px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  position: relative;
  
  &:hover {
    background: #007bff;
    color: white;
    border-color: #007bff;
  }
`;

const CategoryBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: };
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
`;

const categories = [
  { name: 'Electronics',  path: '/category/electronics' },
  { name: 'Fashion',  path: '/category/fashion' },
  { name: 'Home',  path: '/category/home' },
  { name: 'Beauty',  path: '/category/beauty' },
  { name: 'Grocery',  path: '/category/grocery' }
];

const CategoryNavigation = () => {
  return (
    <CategoryContainer>
      {categories.map((category, index) => (
        <CategoryLink key={index} to={category.path}>
          <CategoryButton variant="category">
            {category.name}
            <CategoryBadge color={category.color}>{category.badge}</CategoryBadge>
          </CategoryButton>
        </CategoryLink>
      ))}
    </CategoryContainer>
  );
};

export default CategoryNavigation;

