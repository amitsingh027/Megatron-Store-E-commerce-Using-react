import React from 'react';
import HeroSection from './HeroSection';
import CategoryNavigation from './CategoryNavigation';
import SpecialOffers from './SpecialOffers';
import DealOfTheDay from './DealOfTheDay';
import PopularProducts from './PopularProducts';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <CategoryNavigation />
      <SpecialOffers />
      <DealOfTheDay />
      <PopularProducts />
    </>
  );
};

export default HomePage;

