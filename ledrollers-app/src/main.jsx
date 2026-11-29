import React from 'react';
import {Link} from 'react-router-dom';
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import './styles/globals.css';
import './styles/Products.css';
import Benefits from './components/Benefits';
import FeaturedProducts from './components/FeaturedProducts';
import MediaGallery from './components/MediaGallery';
import Footer from './components/Footer';
import Products from './components/Products';
import ProductDetails from './components/ProductDetails';
import About from './components/About';
import PrivacyPolicy from './components/PrivacyPolicy';
import CookiePolicy from './components/CookiePolicy';
import TermsAndConditions from './components/TermsAndConditions';
import ScrollToTop from './components/ScrollToTop';

function App() {

  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    const observeElements = () => {
      const elements = document.querySelectorAll('.benefit-item, .gallery-item, .featured-products-card, .product-card, .hero-text-content, .hero-visual-side');
      elements.forEach((element, index) => {
        if (element.classList.contains('scroll-reveal-ready')) return;
        element.classList.add('scroll-reveal-ready');
        element.style.setProperty('--scroll-delay', `${Math.min(index % 6, 5) * 90}ms`);
        observer.observe(element);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

    observeElements();
    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop/>
      <SidebarProvider open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <AppSidebar />
        <SidebarInset>
        <div className="app-content">
              <header className="header">
            
        <div
          className={`fixed z-50 top-5 left-0 md:top-[18px] ${isSidebarOpen ? 'md:left-[250px]' : 'md:left-2'}`}
        >
          <SidebarTrigger className="size-7 scale-120 md:size-8 md:scale-150" />
        </div>
            <Link to="/" className="ledrollers-logo">LedRollers</Link>
        </header>
          <Routes>
            <Route 
              path="/" 
              element={
                <>
                  <Hero />
                  <Benefits />
                  <FeaturedProducts />
                  <MediaGallery />
                </>
              } 
            />
            <Route 
              path="/products" 
              element={<Products />} 
            />
             <Route 
             path="/product/:id" 
              element={<ProductDetails />} 
             />
            <Route 
              path="/products/boys" 
              element={<Products categoryFilter="boy" />} 
            />
            <Route 
              path="/products/girls" 
              element={<Products categoryFilter="girl" />} 
            />
            <Route path="/products/non-light-shoes" element={<Products categoryFilter="no-rollers" />} />
            <Route
              path="/about"
              element={<About />}
            />
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />
            <Route path="/cookies"
             element={<CookiePolicy />} 
             />
             <Route path="/terms" 
             element={<TermsAndConditions />} 
             />
          </Routes>
          <Footer />
        </div>
        </SidebarInset>
      </SidebarProvider>
    </Router>
  );
}

const rootEl = document.getElementById('root');
if (rootEl && !rootEl._root) {
  const root = createRoot(rootEl);
  rootEl._root = root;
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else if (rootEl?._root) {
  rootEl._root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

export default App;