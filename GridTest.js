import React, { useState } from "react";
import "./GridTest.css";
import HomeScreen from "./HomeScreen";


const words = [
  // Actions (green)
  { text: "Yes", color: "action" },
  { text: "No", color: "action" },
  { text: "Stop", color: "action" },
  { text: "Go", color: "action" },
  { text: "More", color: "action" },
  { text: "All Done", color: "action" },
  
  // Needs (blue)
  { text: "Want", color: "need" },
  { text: "Help", color: "need" },
  { text: "Eat", color: "need" },
  { text: "Drink", color: "need" },
  { text: "Bathroom", color: "need" },
  { text: "Sleep", color: "need" },
  
  // Feelings (pink)
  { text: "Happy", color: "feeling" },
  { text: "Sad", color: "feeling" },
  { text: "Hurt", color: "feeling" },
  { text: "Cold", color: "feeling" },
  { text: "Hot", color: "feeling" },
  
  // People (gray)
  { text: "Mom", color: "people" },
  { text: "Dad", color: "people" },
  
  // Places (yellow/gold)
  { text: "Home", color: "place" },
  { text: "School", color: "place" },
  { text: "Outside", color: "place" },
  { text: "Inside", color: "place" },
  { text: "Car", color: "place" },
  
  // Entertainment (purple)
  { text: "Music", color: "entertainment" },
  { text: "Book", color: "entertainment" },
  { text: "TV", color: "entertainment" },
  { text: "Toy", color: "entertainment" },
  { text: "Ball", color: "entertainment" },
  
  // Activities (orange)
  { text: "Play", color: "activity" },
  { text: "Come", color: "activity" },
  { text: "Jump", color: "activity" },
  { text: "Run", color: "activity" },
  { text: "Walk", color: "activity" },
  
  // Descriptions (red)
  { text: "Big", color: "description" },
  { text: "Small", color: "description" },
  { text: "Fast", color: "description" },
  { text: "Slow", color: "description" },
  { text: "Soft", color: "description" },
  { text: "Loud", color: "description" }
];

// ElevenLabs voice IDs
const voices = [
  { id: "21m00Tcm4TlvDq8ikWAM", name: "Rachel" },
  { id: "AZnzlk1XvdvUeBnXmlld", name: "Domi" },
  { id: "EXAVITQu4vr4xnSDxMaL", name: "Bella" },
  { id: "ErXwobaYiN019PkySvjV", name: "Antoni" },
  { id: "MF3mGyEYCl7XYWbV9V6O", name: "Elli" },
  { id: "TxGEqnHWrfWFTfGW9XjX", name: "Josh" },
  { id: "VR6AewLTigWG4xSOukaG", name: "Arnold" },
  { id: "pNInz6obpgDQGcFmaJgB", name: "Adam" },
  { id: "yoZ06aMxZJJ28mfd3POQ", name: "Sam" }
];

const GridTest = () => {
  const [message, setMessage] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(voices[0]);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [showHomeScreen, setShowHomeScreen] = useState(false);


  const handleWordClick = (word) => {
    setMessage([...message, word]);
    speakText(word);
  };

  
  const handleDelete = () => {
    if (message.length > 0) {
      const newMessage = [...message];
      newMessage.pop();
      setMessage(newMessage);
    }
  };

 
  const handleCompile = () => {
    if (message.length > 0) {
      const sentence = message.join(" ");
      speakText(sentence);
      alert(`Message compiled: ${sentence}`);
      setMessage([]);
    } else {
      alert("No message to compile.");
    }
  };


  const handleSettings = () => {
    setShowVoiceSettings(!showVoiceSettings);
  };
  

  const handleHome = () => {
    setShowHomeScreen(true); 
    setMessage([]); 
  };

  const handleVoiceChange = (voice) => {
    setSelectedVoice(voice);
    setShowVoiceSettings(false);
  };

  const speakText = async (text) => {
    if (!text) return;
    
    const API_KEY = "your_elevenlabs_API_key";
    const VOICE_ID = selectedVoice.id;
    
    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "xi-api-key": API_KEY,
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_monolingual_v1",
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.5,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
    } catch (error) {
      console.error("Error with text-to-speech:", error);
    }
  };

  
  return (


    <div className="grid-wrapper">

      {showHomeScreen ? (
        <HomeScreen onStartCommunication={() => setShowHomeScreen(false)} />
      ) : (
        /* MAIN */
        <>
        
        {/* Message Bar */}
        <div className="message-bar">
            <div className="message-display">
                {message.length > 0 ? 
                  message.map((word, index) => (
                    <span key={index}>
                      {index > 0 && " "} 
                      <span className="word-item">{word}</span>
                    </span>
                  )) 
                  : 
                  <span className="placeholder">Tap words to build a message</span>
                }
                
                {/* Delete button */}
                {message.length > 0 && (
                  <button 
                    className="delete-button" 
                    onClick={handleDelete}
                    aria-label="Delete last word"
                  >
                    <div className="delete-button-content"></div>
                  </button>
                )}
            </div>
            <button 
              className="compile-button" 
              onClick={handleCompile}
            >
              Compile
            </button>
        </div>

        {/* Main Grid */}
        <div className="grid-container">
            {words.map((item, index) => (
                <button 
                    key={index} 
                    className={`grid-item ${item.color}`}
                    onClick={() => handleWordClick(item.text)}
                >
                    <div className="button-content">
                      <div className="image-placeholder"></div>
                      <div>{item.text}</div>
                    </div>
                </button>
            ))}
        </div>

        {/* Folder Row Centered Below */}
        <div className="folder-row">
            <button className="folder-item">People</button>
            <button className="folder-item">Food</button>
            <button className="folder-item">Things</button>
            <button className="folder-item">Places</button>
        </div>

        {/* Home Button */}
        <button 
          className="home-button" 
          onClick={() => setShowHomeScreen(true)}
          aria-label="Home"
        >
          <div className="house-icon">
            <div className="house-roof"></div>
            <div className="house-body"></div>
            <div className="house-door"></div>
          </div>
        </button>

        {/* Settings Button */}
        <button 
          className="settings-button" 
          onClick={handleSettings}
          aria-label="Settings"
        >
          <div className="gear-icon"></div>
          <div className="gear-teeth">
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
            <div className="gear-tooth"></div>
          </div>
        </button>

        {/* Voice Settings Panel */}
        {showVoiceSettings && (
          <div className="voice-settings-panel">
            <h3>Select Voice</h3>
            <div className="voice-list">
              {voices.map((voice) => (
                <button
                  key={voice.id}
                  className={`voice-option ${selectedVoice.id === voice.id ? 'selected' : ''}`}
                  onClick={() => handleVoiceChange(voice)}
                >
                  {voice.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </>
    )}
  </div>
);
}

export default GridTest;
