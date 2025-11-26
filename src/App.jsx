import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Platform from './pages/Platform';
import Build from './pages/Build';
import Deploy from './pages/Deploy';
import Run from './pages/Run';
import Grow from './pages/Grow';
import Observe from './pages/Observe';
import AIAgent from './pages/AIAgent';
import PreviewEnvironments from './pages/solutions/PreviewEnvironments';
import Rollout from './pages/solutions/Rollout';
import DeveloperPortal from './pages/solutions/DeveloperPortal';
import Scaling from './pages/solutions/Scaling';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Signup from './pages/Signup';
import RequestDemo from './pages/RequestDemo';
import './index.css';

import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import { Status, Security } from './pages/Placeholders';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          {/* Platform Pages */}
          <Route path="platform" element={<Platform />} />
          <Route path="platform/build" element={<Build />} />
          <Route path="platform/deploy" element={<Deploy />} />
          <Route path="platform/run" element={<Run />} />
          <Route path="platform/grow" element={<Grow />} />
          <Route path="platform/observe" element={<Observe />} />
          <Route path="platform/ai-agent" element={<AIAgent />} />

          {/* Solutions Pages */}
          <Route path="solutions/preview-environments" element={<PreviewEnvironments />} />
          <Route path="solutions/rollout" element={<Rollout />} />
          <Route path="solutions/developer-portal" element={<DeveloperPortal />} />
          <Route path="solutions/scaling" element={<Scaling />} />

          {/* Resources & Company */}
          <Route path="resources/blog" element={<Blog />} />
          <Route path="resources/blog/:slug" element={<BlogPost />} />
          <Route path="resources/status" element={<Status />} />
          <Route path="resources/security" element={<Security />} />

          <Route path="pricing" element={<Pricing />} />
          <Route path="about" element={<About />} />
          <Route path="signup" element={<Signup />} />
          <Route path="demo" element={<RequestDemo />} />
          <Route path="request-demo" element={<RequestDemo />} />

          <Route path="*" element={<div className="container" style={{ padding: '4rem', textAlign: 'center' }}><h1>404 - Page Not Found</h1></div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
