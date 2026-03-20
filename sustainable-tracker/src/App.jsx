import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
// Import stubs for pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ActivityTracker from './pages/ActivityTracker';
import Analytics from './pages/Analytics';
import Suggestions from './pages/Suggestions';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Protected routes wrapped in Layout */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/activity" element={<ActivityTracker />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/suggestions" element={<Suggestions />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
      </Route>
    </Routes>
    <Toaster position="top-right" toastOptions={{
      className: 'font-sans font-medium',
      style: {
        borderRadius: '12px',
      }
    }} />
    </>
  );
}

export default App;
