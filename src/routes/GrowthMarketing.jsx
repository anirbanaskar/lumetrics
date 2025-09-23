import React from 'react'
import Footer from '../components/Footer'
import { CtaHome } from '../components/CtaHome'
import Header from '../components/Header'

const GrowthMarketing = () => {
  return (
    <>
    <Header />
    <div>
    <section className="page-title">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <h2>Growth Marketing Solutions</h2>
                        <ol className="breadcrumb">
                            <li><a href="/">Home</a></li>
                            <li>Growth Marketing</li>
                        </ol>
                    </div>
                </div>
            </div> 
        </section>

        <section className="service-single-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-md-8">
                        <div className="service-content">
                            <div className="img-holder">
                                <img src="assets/images/service-single/growth-marketing-services.png" alt="Growth Marketing Services" />
                            </div>
                            <h2 style={{marginBottom: '20px'}}>Growth Marketing Solutions</h2>
                            <p>At Lumetrics, we believe that marketing should do more than just drive traffic — it should drive measurable growth. Our <b>Growth Marketing Solutions</b> are designed to help brands cut through the noise, reach the right audience, and achieve sustainable business outcomes. With over a decade of experience across FMCG, Insurance, E-commerce, and Hospitality, we combine performance marketing, paid media, SEO, and content strategies to ensure that every marketing rupee you invest generates results.</p>
                            <h3 style={{marginBottom: '20px'}}>Our Approach to Growth Marketing</h3>
                            <ol>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Performance Marketing:</h4>
                                    <p>We design and manage targeted campaigns across Google, Meta, and other leading media networks to maximize visibility and conversions. By leveraging advanced audience segmentation, remarketing, and continuous A/B testing, we ensure that every campaign drives measurable outcomes. Our approach focuses on optimizing ad spend to deliver higher ROI, reducing acquisition costs, and reaching customers at the right time with the right message.</p>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Search Engine Optimization (SEO):</h4>
                                    <p>Our SEO strategies go beyond keywords — we build holistic frameworks that strengthen your brand’s digital footprint. From in-depth keyword research and technical SEO audits to on-page optimization and authoritative link building, we ensure your website ranks higher and attracts the right audience. With structured content strategies and constant performance tracking, we help brands capture organic traffic, increase visibility, and dominate search results in competitive markets.</p>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Content & Video Marketing:</h4>
                                    <p>Content today is the voice of your brand, and we help you amplify it. Our team creates influencer-led campaigns, expert-backed video strategies, and optimized YouTube content that not only boosts engagement but also drives conversions. From crafting compelling narratives to producing performance-driven video assets, we ensure that your content resonates with your audience and builds long-term trust. By combining storytelling with data insights, we help brands establish authority and grow communities.</p>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>E-commerce Growth:</h4>
                                    <p>Selling online requires more than just listings — it demands performance-first strategies tailored to each platform. Whether it’s scaling revenue on Amazon or boosting direct-to-consumer (D2C) websites, we develop growth roadmaps that combine performance marketing, SEO, and conversion optimization. We optimize product visibility, manage reviews and ratings, and use data-driven advertising strategies to accelerate sales. Our expertise lies in transforming e-commerce channels into consistent revenue engines for brands across categories.</p>
                                </li>
                            </ol>
                            <div className="img-with-text" style={{marginTop: '100px'}}>
                                <h3>Why Choose Lumetrics?</h3>
                                <div className="img-holder">
                                    <img src="assets/images/service-single/growth-marketing-solutions.jpg" alt="Growth Marketing Solutions" />
                                </div>
                                <div className="text">
                                    
                                    <p>With a proven track record of working with top brands like Johnson & Johnson, Mamaearth, and HUL, Lumetrics brings an integrated approach that combines paid, organic, and content strategies to drive measurable growth. Our data-driven optimization methods are designed to reduce acquisition costs while maximizing conversions, ensuring that every marketing effort delivers tangible business outcomes. The results speak for themselves — improved Share of Voice in competitive categories, rapid scaling of online revenue channels, and consistent ROI across platforms. With Lumetrics as your growth partner, marketing transforms from unpredictable campaigns into a predictable engine that fuels your brand’s long-term success.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col col-md-4">
                        <div className="service-sidebar">
                            <div className="widget all-services">
                                <h3>All Services</h3>
                                <ul>
                                    <li className="current"><a href="/">Strategy & Research</a></li>
                                    <li><a href="/">Technical SEO Audit</a></li>
                                    <li><a href="/">Managment & Marketing</a></li>
                                    <li><a href="/">Media Promotion</a></li>
                                    <li><a href="/">Onsite SEO</a></li>
                                    <li><a href="/">Reports & Analytics</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </section>
        </div>
        <CtaHome />
        <Footer />
    </>
    
  )
}

export default GrowthMarketing