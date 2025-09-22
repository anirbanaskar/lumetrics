// Home
import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import Featured from '../components/Featured';
import AboutUs from '../components/AboutUs';
import ServicesHome from '../components/ServicesHome';
import HomeNumbers from '../components/HomeNumbers';
import PortfolioHome from '../components/PortfolioHome';
const Home = () => {
return (
    <div>
        <Header />
        <HeroBanner />
        <Featured />
        <AboutUs />
        <ServicesHome />
        <HomeNumbers />
        <PortfolioHome />
    </div>
)
}
export default Home