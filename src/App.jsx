import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import SiteHeader from './components/SiteHeader';
import SiteFooter, { BackToTop } from './components/SiteFooter';
import HomePage from './pages/HomePage';
import AdvisoryPage from './pages/AdvisoryPage';
import VenturesPage from './pages/VenturesPage';
import InsightsPage from './pages/InsightsPage';
import ArticlePage from './pages/ArticlePage';
import ContactPage from './pages/ContactPage';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <SiteHeader />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/advisory" element={<AdvisoryPage />} />
                <Route path="/ventures" element={<VenturesPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:slug" element={<ArticlePage />} />
                <Route path="/contact" element={<ContactPage />} />
            </Routes>
            <SiteFooter />
            <BackToTop />
        </Router>
    );
}

export default App;
