import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Home from "./routes/Home";
import GrowthMarketing from './routes/GrowthMarketing';
import AiTechSystem from './routes/AiTechSystem';
import FunnelIntelligence from './routes/FunnelIntelligence';
import AboutPage from './routes/AboutPage';


const App = () => {
    return <div>       
        <Router>
                <Routes>
                    <Route exact path="/" element={<Home/>} />
                    <Route exact path="/about-us" element={<AboutPage/>} />
                    <Route exact path="/growth-marketing" element={<GrowthMarketing/>} />
                    <Route exact path="/ai-tech-solutions" element={<AiTechSystem/>} />
                    <Route exact path="/funnel-optimization" element={<FunnelIntelligence/>} />
                </Routes>
            </Router>
    </div>;
};

export default App;