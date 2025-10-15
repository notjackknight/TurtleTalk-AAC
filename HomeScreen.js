import React from 'react';
import './GridTest.css';

const HomeScreen = ({ onStartCommunication }) => {
  return (
    <div className="home-screen">
      <div className="home-screen-content">
        <h1>TurtleTalk AAC</h1>
        
        <div className="home-screen-description">
          <p>An assistive communication tool designed to help you express yourself with ease.</p>
        </div>
        
        <div className="home-screen-features">
          <div className="feature">
            <div className="feature-icon">🗣️</div>
            <h3>Easy Communication</h3>
            <p>Build messages by tapping words in different categories</p>
          </div>
          
          <div className="feature">
            <div className="feature-icon">🔊</div>
            <h3>Text-to-Speech</h3>
            <p>Hear your message spoken aloud with customizable voices</p>
          </div>
          
          <div className="feature">
            <div className="feature-icon">👥</div>
            <h3>Personalization</h3>
            <p>Select different voices and word categories to suit your needs</p>
          </div>
        </div>
        
        <button 
          className="start-communication-button"
          onClick={onStartCommunication}
        >
          Start Communicating
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;