import React, { useState, useEffect, useRef } from 'react';
import { socket } from '../socket';
import './Chat.css';

const ChatIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function Chat({ username }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const handleNewMessage = (message) => setMessages((prev) => [...prev, message]);
    socket.on('chat:new-message', handleNewMessage);
    return () => socket.off('chat:new-message', handleNewMessage);
  }, []);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() && username) {
      socket.emit('chat:send-message', { sender: username, text: inputValue });
      setInputValue('');
    }
  };

  const formatTimestamp = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <>
      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header"><h3>Session Chat</h3></div>
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.sender === username ? 'own-message' : ''}`}>
                <div className="message-bubble">
                  <strong className="message-sender">{msg.sender}</strong>
                  <p className="message-text">{msg.text}</p>
                  <span className="message-timestamp">{formatTimestamp(msg.timestamp)}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={sendMessage} className="chat-form">
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Type a message..." disabled={!username} className="figma-input"/>
            <button type="submit" className="figma-button" disabled={!username}>Send</button>
          </form>
        </div>
      )}
      <button className="chat-toggle-button figma-button" onClick={() => setIsOpen(!isOpen)}><ChatIcon /></button>
    </>
  );
}
export default Chat;