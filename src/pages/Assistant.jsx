import { useState, useRef, useEffect } from 'react';
import { Send, Bot } from 'lucide-react';
import { assistantQA } from '../data/electionContent';

export default function Assistant() {
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: "Hello! I am your Indian Election Assistant. Ask me anything about the election process, voting machines, or rules!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and finding response
    setTimeout(() => {
      let response = "I'm sorry, I don't have information on that specific topic. Try asking about EVMs, the Election Commission, NOTA, or voter eligibility.";
      
      const lowerInput = userMessage.toLowerCase();
      
      for (const qa of assistantQA) {
        if (qa.keywords.some(kw => lowerInput.includes(kw))) {
          response = qa.response;
          break;
        }
      }

      setMessages(prev => [...prev, { sender: 'assistant', text: response }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fade-in">
      <header className="page-header">
        <h1 className="page-title">AI <span>Assistant</span></h1>
        <p className="page-subtitle">Get instant answers about the Indian electoral system.</p>
      </header>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message ${msg.sender}`}>
              {msg.sender === 'assistant' && <Bot size={16} style={{ marginBottom: '8px', opacity: 0.6 }} />}
              <div>{msg.text}</div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message assistant" style={{ fontStyle: 'italic', opacity: 0.7 }}>
              Assistant is thinking...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input-area">
          <input 
            type="text" 
            className="chat-input"
            placeholder="Ask about EVM, NOTA, Eligibility..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="chat-send-btn" onClick={handleSend} aria-label="Send message">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
