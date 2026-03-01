import React, { useState, useRef, useCallback } from "react";
import "./GridTest.css";
import HomeScreen from "./HomeScreen";
import words from "./data/words";

// ── ElevenLabs voices (used only when API key is configured) ──
const elevenLabsVoices = [
  { id: "21m00Tcm4TlvDq8ikWAM", name: "Rachel" },
  { id: "AZnzlk1XvdvUeBnXmlld", name: "Domi" },
  { id: "EXAVITQu4vr4xnSDxMaL", name: "Bella" },
  { id: "ErXwobaYiN019PkySvjV", name: "Antoni" },
  { id: "MF3mGyEYCl7XYWbV9V6O", name: "Elli" },
  { id: "TxGEqnHWrfWFTfGW9XjX", name: "Josh" },
  { id: "VR6AewLTigWG4xSOukaG", name: "Arnold" },
  { id: "pNInz6obpgDQGcFmaJgB", name: "Adam" },
  { id: "yoZ06aMxZJJ28mfd3POQ", name: "Sam" },
];

// ── Category folders ──
const categories = [
  { label: "People", filter: "people" },
  { label: "Food", filter: "need" },     // maps to "need" words like Eat, Drink
  { label: "Things", filter: "entertainment" },
  { label: "Places", filter: "place" },
];

// ── Check for optional ElevenLabs key ──
const ELEVENLABS_API_KEY = process.env.REACT_APP_ELEVENLABS_API_KEY || "";

const GridTest = () => {
  const [message, setMessage] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(elevenLabsVoices[0]);
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [showHomeScreen, setShowHomeScreen] = useState(true);
  const [activeFilter, setActiveFilter] = useState(null);
  const [isCompiling, setIsCompiling] = useState(false);

  const messageBarRef = useRef(null);

  // ── Derived: which words to display ──
  const displayedWords = activeFilter
    ? words.filter((w) => w.color === activeFilter)
    : words;

  // ── Text-to-Speech ──
  const speakText = useCallback(
    async (text) => {
      if (!text) return;

      // Try ElevenLabs first if key is configured
      if (ELEVENLABS_API_KEY) {
        try {
          const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${selectedVoice.id}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "xi-api-key": ELEVENLABS_API_KEY,
              },
              body: JSON.stringify({
                text,
                model_id: "eleven_monolingual_v1",
                voice_settings: { stability: 0.5, similarity_boost: 0.5 },
              }),
            }
          );

          if (response.ok) {
            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio(audioUrl);
            audio.play();
            return; // success — don't fall through
          }
        } catch (err) {
          console.warn("ElevenLabs TTS failed, falling back to browser TTS:", err);
        }
      }

      // Fallback: free browser Web Speech API
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel(); // stop any in-progress speech
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    },
    [selectedVoice]
  );

  // ── Handlers ──
  const handleWordClick = (word) => {
    setMessage((prev) => [...prev, word]);
    speakText(word);
  };

  const handleDelete = () => {
    setMessage((prev) => {
      if (prev.length === 0) return prev;
      return prev.slice(0, -1);
    });
  };

  const handleClearAll = () => {
    setMessage([]);
  };

  const handleCompile = () => {
    if (message.length === 0) return;
    const sentence = message.join(" ");
    speakText(sentence);

    // Visual feedback — flash the message bar
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setMessage([]);
    }, 1200);
  };

  const handleSettings = () => {
    setShowVoiceSettings((prev) => !prev);
  };

  const handleVoiceChange = (voice) => {
    setSelectedVoice(voice);
    setShowVoiceSettings(false);
  };

  const handleFolderClick = (filterValue) => {
    // Toggle: if same filter clicked again, show all
    setActiveFilter((prev) => (prev === filterValue ? null : filterValue));
  };

  // ── Render ──
  return (
    <div className="grid-wrapper">
      {showHomeScreen ? (
        <HomeScreen onStartCommunication={() => setShowHomeScreen(false)} />
      ) : (
        <>
          {/* ── Message Bar ── */}
          <div className={`message-bar ${isCompiling ? "compiling" : ""}`} ref={messageBarRef}>
            <div className="message-display">
              {message.length > 0 ? (
                message.map((word, index) => (
                  <span key={index}>
                    {index > 0 && " "}
                    <span className="word-item">{word}</span>
                  </span>
                ))
              ) : (
                <span className="placeholder">Tap words to build a message</span>
              )}

              {/* Clear-all & Delete buttons */}
              {message.length > 0 && (
                <div className="message-actions">
                  {message.length > 1 && (
                    <button
                      className="clear-all-button"
                      onClick={handleClearAll}
                      aria-label="Clear all words"
                      title="Clear all"
                    >
                      ✕
                    </button>
                  )}
                  <button
                    className="delete-button"
                    onClick={handleDelete}
                    aria-label="Delete last word"
                    title="Delete last"
                  >
                    ⌫
                  </button>
                </div>
              )}
            </div>
            <button className="compile-button" onClick={handleCompile}>
              ▶ Speak
            </button>
          </div>

          {/* ── Main Grid ── */}
          <div className="grid-container">
            {displayedWords.map((item, index) => (
              <button
                key={item.text + index}
                className={`grid-item ${item.color}`}
                onClick={() => handleWordClick(item.text)}
              >
                <div className="button-content">
                  <img
                    src={item.image}
                    alt={item.text}
                    className="word-icon"
                    draggable={false}
                    onError={(e) => {
                      // Show emoji fallback when image is missing
                      e.target.style.display = "none";
                      const fallback = e.target.nextElementSibling;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                  <span className="emoji-fallback" style={{ display: "none" }}>
                    {item.emoji}
                  </span>
                  <div className="word-label">{item.text}</div>
                </div>
              </button>
            ))}
          </div>

          {/* ── Folder Row (Category Filters) ── */}
          <div className="folder-row">
            {categories.map((cat) => (
              <button
                key={cat.filter}
                className={`folder-item ${activeFilter === cat.filter ? "active" : ""}`}
                onClick={() => handleFolderClick(cat.filter)}
              >
                {cat.label}
              </button>
            ))}
            {activeFilter && (
              <button
                className="folder-item show-all"
                onClick={() => setActiveFilter(null)}
              >
                Show All
              </button>
            )}
          </div>

          {/* ── Home Button ── */}
          <button
            className="home-button"
            onClick={() => { setShowHomeScreen(true); setMessage([]); }}
            aria-label="Home"
          >
            🏠
          </button>

          {/* ── Settings Button ── */}
          <button
            className="settings-button"
            onClick={handleSettings}
            aria-label="Settings"
          >
            ⚙️
          </button>

          {/* ── Voice Settings Panel ── */}
          {showVoiceSettings && (
            <div className="voice-settings-panel">
              <h3>Select Voice</h3>
              <p className="voice-engine-label">
                {ELEVENLABS_API_KEY ? "ElevenLabs" : "Browser Voice (Free)"}
              </p>
              <div className="voice-list">
                {ELEVENLABS_API_KEY ? (
                  elevenLabsVoices.map((voice) => (
                    <button
                      key={voice.id}
                      className={`voice-option ${selectedVoice.id === voice.id ? "selected" : ""}`}
                      onClick={() => handleVoiceChange(voice)}
                    >
                      {voice.name}
                    </button>
                  ))
                ) : (
                  <p className="voice-hint">
                    Using your browser's built-in text-to-speech. Add an ElevenLabs API key in your <code>.env</code> file for premium voices.
                  </p>
                )}
              </div>
              <button className="close-settings" onClick={() => setShowVoiceSettings(false)}>
                Close
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GridTest;
