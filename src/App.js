import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthContext } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ShopDashboard from './pages/ShopDashboard';
import Districts from './pages/Districts';
import Shops from './pages/Shops';
import StockManagement from './pages/StockManagement';
import Distribution from './pages/Distribution';
import Reports from './pages/Reports';
import './App.css';

function DashboardRouter() {
  const { user } = React.useContext(AuthContext);
  
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  } else {
    return <ShopDashboard />;
  }
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            <Route
              path="/dashboard"
              element={
                <>
                  <Navbar />
                  <DashboardRouter />
                </>
              }
            />
            
            <Route
              path="/districts"
              element={
                <>
                  <Navbar />
                  <Districts />
                </>
              }
            />
            
            <Route
              path="/shops"
              element={
                <>
                  <Navbar />
                  <Shops />
                </>
              }
            />
            
            <Route
              path="/stock"
              element={
                <>
                  <Navbar />
                  <StockManagement />
                </>
              }
            />
            
            <Route
              path="/distribution"
              element={
                <>
                  <Navbar />
                  <Distribution />
                </>
              }
            />
            
            <Route
              path="/reports"
              element={
                <>
                  <Navbar />
                  <Reports />
                </>
              }
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;