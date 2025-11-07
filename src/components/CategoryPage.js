import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { getCategoryProducts } from '../data/products';
import Card from './Card';
import Button from './Button';
const CategoryContainer = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;
const CategoryHeader = styled.div`
  margin-bottom: 32px;
  text-align: center;
`;
const CategoryTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
  text-transform: capitalize;
`;
const CategorySubtitle = styled.p`
  font-size: 16px;
  color: #666;
  margin-bottom: 24px;
`;
const FilterSection = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  justify-content: center;
`;
const FilterButton = styled(Button)`
  background: ${props => (props.active ? '#007bff' : 'white')};
  color: ${props => (props.active ? 'white' : '#333')};
  border: 1px solid #dee2e6;
  padding: 8px 16px;
  font-size: 14px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
`;

const ProductCard = styled(Card)`
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const ProductImageWrapper = styled.div`
  width: 100%;
  height: 200px;
  background: ${props => props.gradient || '#f5f5f5'};
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
`;

const ProductImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ProductInfo = styled.div`
  padding: 16px;
`;

const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
`;

const ProductDescription = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  line-height: 1.4;
`;

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`;
const CurrentPrice = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: #007bff;
`;
const OriginalPrice = styled.span`
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
`;
const Discount = styled.span`
  font-size: 12px;
  background: #28a745;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
`;

const RatingSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;
const Rating = styled.span`
  font-size: 14px;
  color: #ffc107;
  font-weight: 600;
`;
const Reviews = styled.span`
  font-size: 12px;
  color: #666;
`;
const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;
const AddToCartButton = styled(Button)`
  flex: 1;
  background: #007bff;
  color: white;
  padding: 10px;
  font-weight: 600;
`;
const WishlistButton = styled(Button)`
  background: white;
  color: #007bff;
  border: 1px solid #007bff;
  padding: 10px 16px;
`;
const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
  'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
  'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)'
];
const parsePrice = (priceString) => {
  return parseInt(priceString.replace(/[^0-9]/g, ''), 10);
};
const CategoryPage = () => { 
  const { category } = useParams();
  const products = getCategoryProducts(category);
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortedProducts, setSortedProducts] = useState(products);
  useEffect(() => {
    const sorted = [...products]; 
    switch (activeFilter) {
      case 'lowToHigh':
        sorted.sort((a, b) => parsePrice(a.price)-parsePrice(b.price));
        break;
      case 'highToLow':
        sorted.sort((a, b) => parsePrice(b.price)-parsePrice(a.price));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating-a.rating);
        break;
      case 'bestSellers':
        sorted.sort((a, b) => b.reviews-a.reviews);
        break;
      case 'all':
      default:
        break;
    }
    setSortedProducts(sorted);
  }, [activeFilter, products]);
  const categoryInfo = {
    electronics: {
      title: 'Electronics',
      subtitle: 'Latest gadgets and technology products at best prices'
    },
    fashion: {
      title: 'Fashion',
      subtitle: 'Trendy clothing and accessories for men and women'
    },
    home: {
      title: 'Home & Living',
      subtitle: 'Everything you need to make your house a home'
    },
    beauty: {
      title: 'Beauty & Personal Care',
      subtitle: 'Premium beauty products and personal care essentials'
    },
    grocery: {
      title: 'Grocery & Food',
      subtitle: 'Fresh groceries and organic food products'
    }
  };
  const currentCategory =
    categoryInfo[category] || { title: 'Products', subtitle: 'Browse our collection' };
  return (
    <CategoryContainer>
      <CategoryHeader>
        <CategoryTitle>{currentCategory.title}</CategoryTitle>
        <CategorySubtitle>{currentCategory.subtitle}</CategorySubtitle>
        {}
        <FilterSection>
       <FilterButton active={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>All Products</FilterButton>
          <FilterButton active={activeFilter === 'bestSellers'} onClick={() => setActiveFilter('bestSellers')}>Best Sellers</FilterButton>
          <FilterButton active={activeFilter === 'lowToHigh'} onClick={() => setActiveFilter('lowToHigh')}>Price: Low to High</FilterButton>
          <FilterButton active={activeFilter === 'highToLow'} onClick={() => setActiveFilter('highToLow')}>Price: High to Low</FilterButton>
          <FilterButton active={activeFilter === 'rating'} onClick={() => setActiveFilter('rating')}>Customer Rating</FilterButton>
        </FilterSection>
      </CategoryHeader>

      {}
      <ProductsGrid>
        {sortedProducts.map((product, index) => (
          <ProductCard key={product.id}>
            <ProductImageWrapper gradient={gradients[index % gradients.length]}>
              <ProductImg src={product.image} alt={product.name} />
            </ProductImageWrapper>

            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductDescription>{product.description}</ProductDescription>

              <PriceSection>
                <CurrentPrice>{product.price}</CurrentPrice>
                <OriginalPrice>{product.originalPrice}</OriginalPrice>
                <Discount>{product.discount}</Discount>
              </PriceSection>

              <RatingSection>
                <Rating>⭐ {product.rating}</Rating>
                <Reviews>({product.reviews} reviews)</Reviews>
              </RatingSection>

              <ActionButtons>
                <AddToCartButton>Add to Cart</AddToCartButton>
                <WishlistButton>♡</WishlistButton>
              </ActionButtons>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductsGrid>
    </CategoryContainer>
  );
};

export default CategoryPage;