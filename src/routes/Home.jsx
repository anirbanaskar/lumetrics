// Home
import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import Featured from '../components/Featured';
import AboutUs from '../components/AboutUs';
import ServicesHome from '../components/ServicesHome';
import HomeNumbers from '../components/HomeNumbers';
const Home = () => {
return (
    <div>
        <Header />
        <HeroBanner />
        <Featured />
        <AboutUs />
        <ServicesHome />
        <HomeNumbers />
    </div>
)
}
export default Home