
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Testimonials from './components/Testimonials';
import BlogHighlights from './components/BlogHighlights';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import BlogPage from "./components/BlogPage";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="main-content">
            <Testimonials />
            <BlogHighlights />
            <CTASection />
            <Footer />
          </div>
        } />
        <Route path="/blogs" element={<BlogPage />} />
      </Routes>
    </Router>
  );
}

export default App;