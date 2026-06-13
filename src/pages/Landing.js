import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileFrame from '../components/MobileFrame';
import './Landing.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="landing-container">
        <div className="landing-content">
          <h1 className="landing-title">Welcome to PopX</h1>
          <p className="landing-subtitle">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit.
          </p>

          <div className="landing-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate('/register')}
            >
              Create Account
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/login')}
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

export default Landing;
