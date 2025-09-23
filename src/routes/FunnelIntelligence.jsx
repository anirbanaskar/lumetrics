import React from 'react'
import Footer from '../components/Footer'
import { CtaHome } from '../components/CtaHome'
import Header from '../components/Header'

const FunnelIntelligence = () => {
  return (
    <>
    <Header />
    <div>
    <section className="page-title">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <h2>Funnel Intelligence</h2>
                        <ol className="breadcrumb">
                            <li><a href="/">Home</a></li>
                            <li>Funnel Optimization</li>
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
                                <img src="assets/images/service-single/funnel-optimization.png" alt="Marketing and Sales funnel optimization" />
                            </div>
                            <h2 style={{marginBottom: '20px'}}>Funnel Optimization Solutions</h2>
                            <p>Most businesses lose opportunities not because of a lack of leads, but because of inefficiencies in their funnel. At Lumetrics, our Funnel Intelligence solutions ensure that every touchpoint of your marketing and sales journey is optimized for maximum impact. By combining data, AI, and automation, we identify where customers drop off, optimize engagement, and help you recover lost revenue.</p>
                            <h3 style={{marginBottom: '20px'}}>Our Funnel Optimization Process</h3>
                            <ol>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Full-Funnel Tracking:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>From website visits to final sale, every step is monitored.</li>
                                        <li>Signals from website activity, chat, call, and mail interactions are analyzed.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Audience Optimization:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>Remarketing strategies to re-engage drop-offs.</li>
                                        <li>Lookalike audience creation to expand reach effectively.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4> Creative and Campaign Refinement:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>Testing ad creatives, landing pages, and messages.</li>
                                        <li>AI insights to double down on what works.</li>
                                    </ul>
                                </li>
                                <li style={{marginBottom: '20px'}}>
                                    <h4>Sales Enablement:</h4>
                                    <ul style={{ listStyleType: 'circle' }}>
                                        <li>Automated follow-ups via voice, WhatsApp, and email.</li>
                                        <li>CRM-linked dashboards for lead prioritization.</li>
                                    </ul>
                                </li>
                            </ol>
                            <div className="img-with-text" style={{marginTop: '100px'}}>
                                <h3>Why Funnel Intelligence Matters?</h3>
                                <div className="img-holder">
                                    <img src="assets/images/service-single/funnel-management.jpg" alt="Marketing and Sales Funnel Management" />
                                </div>
                                <div className="text">
                                    
                                    <p>Lumetrics’ Funnel Intelligence is designed to reduce cost per acquisition (CPA), increase lead-to-sale conversion ratios, and help brands stay competitive in cluttered markets. Our proven success stories demonstrate the impact of this approach — reducing the cost of acquisition for Canara HSBC from 210% to 91%, cutting Club Mahindra’s lead cost by 30% through advanced funnel filters, and driving a 70% sales uplift for Mamaearth’s baby category in just four months. What sets us apart is the Lumetrics Advantage: data-driven insights for continuous optimization, intuitive dashboards that provide complete visibility, and outcomes that are both measurable and scalable. With Funnel Intelligence, your brand stops guessing and starts growing, guided by data and powered by AI.</p>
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

export default FunnelIntelligence