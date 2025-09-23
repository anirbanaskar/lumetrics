import React from 'react'
import Footer from '../components/Footer'
import { CtaHome } from '../components/CtaHome'
import Header from '../components/Header'

const AiTechSystem = () => {
  return (
    <>
    <Header />
    <div>
    <section className="page-title">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <h2>AI Tech Systems</h2>
                        <ol className="breadcrumb">
                            <li><a href="/">Home</a></li>
                            <li>AI Tech Systems</li>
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
                                <img src="assets/images/service-single/ai-tech-solutions.png" alt=" AI Tech Solutions" />
                            </div>
                            <h2 style={{marginBottom: '20px'}}>AI Tech Solutions</h2>
                            <p>In today’s digital-first world, technology isn’t just an enabler — it’s the backbone of growth. At Lumetrics, our Smart Tech Systems are built to empower businesses with scalable, automated, and intelligent solutions. From setting up CRMs to deploying AI-based chatbots and voice agents, we ensure that your technology stack supports seamless operations and better customer experiences.</p>
                            <h3 style={{marginBottom: '20px'}}>What We Offer</h3>
                            <ol>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>CRM Development & Integration:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>Custom CRM solutions to manage leads, nurture customers, and track sales pipelines.</li>
                                        <li>Integration with marketing platforms, automation tools, and communication channels.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Landing Pages & Websites:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>High-converting landing pages optimized for lead generation.</li>
                                        <li>Full websites with analytics, heatmaps, and user journey tracking.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>AI-Powered Automations:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>Voice agents for inbound/outbound calls.</li>
                                        <li>WhatsApp bots, Instagram Messenger automation, and email workflows.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Custom Tech Integrations:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>GCLID/FBCLID tracking for campaign attribution.</li>
                                        <li>APIs to connect marketing, CRM, and reporting platforms.</li>
                                    </ul>
                                </li>
                            </ol>
                            <div className="img-with-text" style={{marginTop: '100px'}}>
                                <h3>Why Choose Lumetrics?</h3>
                                <div className="img-holder">
                                    <img src="assets/images/service-single/ai-tech-systems.jpg" alt="AI Tech Systems" />
                                </div>
                                <div className="text">
                                    
                                    <p>With over 10 years of experience in building marketing-led technology stacks, Lumetrics focuses on scalability and automation to save time and reduce manual effort. Our Smart Tech Systems are tailored with industry-specific customization for FMCG, Insurance, Hospitality, and E-commerce, ensuring that every solution meets the unique challenges of each sector. The impact is clear — streamlined sales and marketing workflows, faster response times, improved customer satisfaction, and actionable insights from fully integrated systems. In today’s business landscape, technology is no longer optional; it’s a competitive advantage. Lumetrics ensures your brand isn’t just keeping up but staying ahead.</p>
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

export default AiTechSystem