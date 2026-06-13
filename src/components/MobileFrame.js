import React from 'react';
import './MobileFrame.css';

function MobileFrame({ children }) {
  return (
    <div className="phone-wrapper">
      <div className="phone-frame">
        <div className="phone-screen">{children}</div>
        <div className="phone-bottom-bar">
          <span className="nav-arrow">&#8249;</span>
          <span className="nav-home">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M9 21V12h6v9" />
            </svg>
          </span>
          <span className="nav-arrow">&#8250;</span>
        </div>
      </div>
    </div>
  );
}

export default MobileFrame;
