import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '1rem 2rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/dashboard" style={{
          color: 'white',
          textDecoration: 'none',
          fontSize: '1.5rem',
          fontWeight: 'bold'
        }}>
          🌾 Urea Distribution System
        </Link>
        
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <NavLink 
            to="/dashboard" 
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
              transition: 'background 0.3s'
            })}
          >
            Dashboard
          </NavLink>
          
          {user?.role === 'admin' && (
            <>
              <NavLink 
                to="/districts" 
                style={({ isActive }) => ({
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                  transition: 'background 0.3s'
                })}
              >
                Districts
              </NavLink>
              <NavLink 
                to="/shops" 
                style={({ isActive }) => ({
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                  transition: 'background 0.3s'
                })}
              >
                Shops
              </NavLink>
              <NavLink 
                to="/stock" 
                style={({ isActive }) => ({
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                  transition: 'background 0.3s'
                })}
              >
                Stock Management
              </NavLink>
            </>
          )}
          
          <NavLink 
            to="/distribution" 
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
              transition: 'background 0.3s'
            })}
          >
            Distribution
          </NavLink>
          <NavLink 
            to="/reports" 
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
              transition: 'background 0.3s'
            })}
          >
            Reports
          </NavLink>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: 'white' }}>
            {user?.name} ({user?.role})
          </span>
          <button 
            onClick={logout} 
            style={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '5px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;