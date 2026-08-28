import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import DemoPanel from './components/DemoPanel/DemoPanel';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home/Home'));
const Discover = lazy(() => import('./pages/Discover/Discover'));
const Explore = lazy(() => import('./pages/Explore/Explore'));
const Details = lazy(() => import('./pages/Details/Details'));
const Compare = lazy(() => import('./pages/Compare/Compare'));
const Review = lazy(() => import('./pages/Review/Review'));
const Completion = lazy(() => import('./pages/Completion/Completion'));
const SessionQuality = lazy(() => import('./pages/SessionQuality/SessionQuality'));
const ProductImpact = lazy(() => import('./pages/ProductImpact/ProductImpact'));

function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      color: 'var(--text-secondary)',
      fontSize: 'var(--font-size-lg)',
      gap: '12px',
    }}>
      <div style={{
        width: 24,
        height: 24,
        border: '3px solid var(--border-default)',
        borderTopColor: 'var(--color-primary)',
        borderRadius: '50%',
        animation: 'orbit 0.8s linear infinite',
      }} />
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/explore/:category" element={<Explore />} />
          <Route path="/details/:id" element={<Details />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/review" element={<Review />} />
          <Route path="/completion" element={<Completion />} />
          <Route path="/session-quality" element={<SessionQuality />} />
          <Route path="/impact" element={<ProductImpact />} />
        </Routes>
      </Suspense>
      <DemoPanel />
    </>
  );
}
