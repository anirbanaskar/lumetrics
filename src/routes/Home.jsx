// Home
import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import Featured from '../components/Featured';
import AboutUs from '../components/AboutUs';
import ServicesHome from '../components/ServicesHome';
import HomeNumbers from '../components/HomeNumbers';
import PortfolioHome from '../components/PortfolioHome';
import Testimonials from '../components/Testimonials';
import BlogsHome from '../components/BlogsHome';
import { CtaHome } from '../components/CtaHome';
import Footer from '../components/Footer';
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
        <Testimonials />
        <BlogsHome />
        <CtaHome />
        <Footer />
    </div>
)
}
export default Home