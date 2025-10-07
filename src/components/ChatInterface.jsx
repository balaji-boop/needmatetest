import React, { useState, useRef, useEffect } from 'react';
import './ChatInterface.css';

const ChatInterface = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.start();
    } else {
      alert('Speech recognition not supported in this browser');
    }
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h3>Describe Your Problem</h3>
        <p>Tell me what's bothering you, and I'll find the perfect solutions!</p>
      </div>
      
      <form onSubmit={handleSubmit} className="chat-form">
        <div className="input-container">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g., 'I have back pain while working from home' or 'My room looks dull and boring'"
            className="message-input"
            rows="3"
            disabled={isLoading}
          />
          <div className="input-actions">
            <button
              type="button"
              onClick={isListening ? stopVoiceRecognition : startVoiceRecognition}
              className={`voice-btn ${isListening ? 'listening' : ''}`}
              disabled={isLoading}
            >
              {isListening ? '🎤 Listening...' : '🎤 Voice'}
            </button>
            <button 
              type="submit" 
              className="send-btn"
              disabled={!message.trim() || isLoading}
            >
              {isLoading ? 'Finding Solutions...' : 'Find Solutions'}
            </button>
          </div>
        </div>
      </form>

      <div className="example-prompts">
        <p>Try these examples:</p>
        <div className="prompt-chips">
          <button 
            className="prompt-chip"
            onClick={() => setMessage("I have back pain while working from home")}
            disabled={isLoading}
          >
            Back pain while working
          </button>
          <button 
            className="prompt-chip"
            onClick={() => setMessage("My room looks dull and boring")}
            disabled={isLoading}
          >
            Room looks dull
          </button>
          <button 
            className="prompt-chip"
            onClick={() => setMessage("I can't sleep well at night")}
            disabled={isLoading}
          >
            Can't sleep well
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
