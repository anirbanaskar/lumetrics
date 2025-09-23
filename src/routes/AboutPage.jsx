import React from 'react'
import Footer from '../components/Footer'
import { CtaHome } from '../components/CtaHome'
import Header from '../components/Header'
import ServicesHome from '../components/ServicesHome'
import Testimonials from '../components/Testimonials'

const AboutPage = () => {
  return (
    <>
    <Header />
    <div>
    <section className="page-title">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <h2>About us</h2>
                        <ol className="breadcrumb">
                            <li><a href="/">Home</a></li>
                            <li>About us</li>
                        </ol>
                    </div>
                </div>
            </div> 
        </section>
      
        <section className="about-text-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-md-6">
                        <div className="about-text-area">
                            <div className="section-title-s3">
                                <h2>Great Digital Agency For Your Business Solution</h2>
                            </div>
                            <div className="about-text">
                                <p>In today’s fast-changing digital landscape, brands can no longer rely on fragmented marketing tactics or guesswork. Growth demands a combination of data-driven decision-making, cutting-edge technology, and AI-powered automation. Lumetrics was created to bring these elements together, helping businesses unlock their full potential and achieve consistent, measurable success. </p>
                                <p>Choosing Lumetrics means partnering with a team that understands both marketing and technology at a deep level. Our advantage lies in:</p>
                                <ul>
                                    <li><b>Experience Across Industries:</b> Expertise in FMCG, Insurance, Hospitality, and E-commerce.</li>
                                    <li><b>Technology-Led Marketing:</b> AI-driven automations, CRM integrations, and SEO tools.It is a long established fact that a reader will be distracted </li>
                                    <li><b>End-to-End Funnel Ownership:</b> From awareness to conversions and beyond.</li>
                                    <li><b>Client Visibility:</b> Dashboards and insights that keep stakeholders informed and empowered.The point of using Lorem Ipsum is that </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col col-md-6">
                        <div className="about-img">
                            <img src="assets/images/about-pic3.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </section>


         <section className="about-text-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-md-12">
                        <div className="about-text-area">
                            <div className="section-title-s3">
                                <h4>Who We Are</h4>
                            </div>
                            <div className="about-text">
                                <p>Lumetrics is a growth-focused marketing and technology company that specializes in optimizing the entire sales and marketing funnel. Founded on the principle of merging performance marketing expertise with smart technology systems, we empower brands to scale faster, reduce inefficiencies, and build lasting customer relationships.</p>
                                <p>With over a decade of proven success across industries like FMCG, Insurance, E-commerce, and Hospitality, Lumetrics is trusted by leading brands for its ability to deliver growth that is both measurable and sustainable. Our work is backed by a strong foundation of analytics, automation, and creative execution that aligns with business goals.</p>
                                <hr style={{border: 'none', height: '1px', backgroundColor:'rgba(254, 108, 53,0.3)'}}></hr>
                            </div>
                            <div className="section-title-s3">
                                <h4>Our Vision</h4>
                            </div>
                            <div className="about-text">
                                <p>To become the most trusted growth partner for businesses worldwide by combining marketing, technology, and AI to transform investments into long-term business outcomes.</p>
                            </div>
                            <div className="section-title-s3">
                                <h4>Our Mission</h4>
                            </div>
                            <div className="about-text">
                                <p>To empower brands with data-driven marketing, AI automation, and funnel intelligence that turn campaigns into predictable growth engines.</p>
                                <hr style={{border: 'none', height: '1px', backgroundColor:'rgba(254, 108, 53,0.3)'}}></hr>
                            </div>
                            <div className="section-title-s3">
                                <h4>Why Brands Trust Us</h4>
                            </div>
                            <div className="about-text">
                                <p>Brands trust Lumetrics because we deliver clarity, accountability, and results. Our clients know that when we run a campaign, optimize a funnel, or build a system, it is designed with one goal in mind: growth.</p>
                                <p>We believe in building long-term partnerships, not short-term wins. Every engagement is structured to align with your brand’s business objectives, whether that means scaling e-commerce revenue, reducing acquisition costs, or improving customer retention.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        </div> 
        <ServicesHome /> 
        <Testimonials />
        <CtaHome />
        <Footer />
        
    </>
  )
}

export default AboutPage