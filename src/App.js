import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm your AI assistant. You can ask me about Muhammad Mubasher's skills, projects, experience, education, or anything else about his portfolio.",
      sender: 'bot'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const messagesEndRef = useRef(null);

  // Portfolio data
  const portfolioData = {
    skills: [
      { category: "AI/ML", items: ["TensorFlow","Pandas","Numpy", "cv2", "OpenCV", "NLP", "Computer Vision"] },
      { category: "Web Development", items: ["React", "Flash", "FastAPI", "CSS", "JavaScript"] },
      { category: "Programming", items: ["Python", "Deep learning"] },
    ],
    projects: [
      {
        title: "AI Portfolio Chatbot",
        description: "Intelligent chatbot using TensorFlow for NLP and React for interface",
        tech: ["Python", "TensorFlow", "React", "FastAPI"],
        year: "2025"
      },
      {
        title: "Face Mask Detection",
        description: "Real-time computer vision system for mask compliance monitoring",
        tech: ["Python", "OpenCV", "TensorFlow", "Flask","Pandas","Numpy", "cv2","etc"],
        year: "2025"
      },
      {
        title: "Carrer Chatbot",
        description: "Full-stack platform with AIc arrer chatbot",
        tech: ["Python", "Flask", "TensorFlow"],
        year: "2025"
      },

    ],
    experience: [
      {
        role: "AI Developer",
        company: "skill development",
        period: "2025 - Present",
        description: "Developed AI models including chatbots and computer vision system etc."
      },
      {
        role: "Full Stack Developer",
        company: "Digital Innovations",
        period: "2025 - present",
        description: "Built full-stack web applications."
      }
    ],
    education: [
      {
        degree: "Bachelor of Computer Science",
        school: "University of Technology",
        period: "2023 - 2025"
      }
    ]
  };

  // Detect screen size
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      
      // Auto-open chat on desktop, close on mobile
      if (width > 768) {
        setIsChatOpen(true);
      } else {
        setIsChatOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim() || isLoading) return;
    
    const userMessage = inputMessage.trim();
    setInputMessage('');
    
    // Add user message
    setMessages(prev => [...prev, {
      text: userMessage,
      sender: 'user'
    }]);
    
    setIsLoading(true);
    
    try {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
        const response = await fetch(`${apiUrl}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, user_id: 'visitor' })
      });
      
      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, {
          text: data.response,
          sender: 'bot'
        }]);
      } else {
        throw new Error('API Error');
      }
    } catch (error) {
      // Simple response without specific conditionals
      const response = "I can help you learn about this portfolio. You can ask about skills, projects, work experience, education, or contact information.";
      
      setMessages(prev => [...prev, {
        text: response,
        sender: 'bot'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      text: "Hello! I'm your AI assistant. You can ask me about Muhammad Mubasher's skills, projects, experience, education, or anything else about his portfolio.",
      sender: 'bot'
    }]);
  };

  return (
    <div className="App">
      <div className="main-layout">
        {/* Portfolio Content - Left Side */}
        <div className="portfolio-side">
          <header className="portfolio-header">
            <div className="profile">
              <div className="avatar">M</div>
              <div className="profile-info">
                <h1>Muhammad Mubasher</h1>
                <p className="title">AI & Full Stack Developer</p>
                <p className="tagline">Building intelligent solutions with modern technologies</p>
                <div className="contact-info">
                  <span className="contact-item">📧 muhammadmuhammadkasur@gmail.com</span>
                  <span className="contact-item">📱 +92 326 0326600</span>
                  <span className="contact-item">📍 Pakistan</span>
                </div>
              </div>
            </div>
          </header>

          <div className="portfolio-content">
            {/* About Section */}
            <section className="section about-section">
              <h2>About</h2>
              <p className="about-text">
                Passionate AI and Full Stack Developer with expertise in building intelligent 
                applications using modern technologies. Specialized in machine learning, 
                computer vision, and scalable web applications.
              </p>
            </section>

            {/* Skills Section */}
            <section className="section">
              <div className="section-header">
                <h2>Technical Skills</h2>
                <span className="section-icon">🚀</span>
              </div>
              <div className="skills-container">
                {portfolioData.skills.map((skillGroup, index) => (
                  <div key={index} className="skill-group">
                    <h3>{skillGroup.category}</h3>
                    <div className="skill-items">
                      {skillGroup.items.map((skill, i) => (
                        <span key={i} className="skill-item">{skill}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects Section */}
            <section className="section">
              <div className="section-header">
                <h2>Projects</h2>
                <span className="section-icon">💻</span>
              </div>
              <div className="projects-grid">
                {portfolioData.projects.map((project, index) => (
                  <div key={index} className="project-card">
                    <div className="project-header">
                      <div className="project-title">
                        <h3>{project.title}</h3>
                        <span className="project-year">{project.year}</span>
                      </div>
                    </div>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience Section */}
            <section className="section">
              <div className="section-header">
                <h2>Experience</h2>
                <span className="section-icon">💼</span>
              </div>
              <div className="experience-list">
                {portfolioData.experience.map((exp, index) => (
                  <div key={index} className="experience-card">
                    <div className="exp-header">
                      <h3>{exp.role}</h3>
                      <span className="exp-period">{exp.period}</span>
                    </div>
                    <p className="company">{exp.company}</p>
                    <p className="exp-desc">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education Section */}
            <section className="section">
              <div className="section-header">
                <h2>Education</h2>
                <span className="section-icon">🎓</span>
              </div>
              <div className="education-list">
                {portfolioData.education.map((edu, index) => (
                  <div key={index} className="education-card">
                    <h3>{edu.degree}</h3>
                    <p className="school">{edu.school}</p>
                    <p className="edu-period">{edu.period}{edu.gpa ? ` • GPA: ${edu.gpa}` : ''}</p>
                  </div>
                ))}
              </div>
            </section>

            <footer className="portfolio-footer">
              <p className="footer-text">
                <span className="chat-icon">💬</span> 
                {isMobile ? 'Tap the chat button to ask questions' : 'Chat with AI assistant to learn more'}
              </p>
            </footer>
          </div>
        </div>

        {/* Chatbot Sidebar - Right Side */}
        <div className={`chatbot-side ${isChatOpen ? 'open' : 'closed'} ${isMobile ? 'mobile' : ''}`}>
          <div className="chatbot-container">
            {/* Chat Header - Simplified */}
            <div className="chat-header">
              <div className="chat-title">
                {isMobile ? (
                  <>
                    <button 
                      className="close-chat-btn"
                      onClick={() => setIsChatOpen(false)}
                    >
                      ✕
                    </button>
                    <div className="chat-title-center">
                      <h3>AI Assistant</h3>
                      <p className="chat-subtitle">Ask about portfolio</p>
                    </div>
                    <button 
                      className="clear-chat-btn"
                      onClick={clearChat}
                    >
                      Clear
                    </button>
                  </>
                ) : (
                  <div className="chat-title-desktop">
                    <div>
                      <h3>AI Assistant</h3>
                      <p className="chat-subtitle">Ask about any section</p>
                    </div>
                    <button 
                      className="clear-chat-btn"
                      onClick={clearChat}
                    >
                      Clear Chat
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Chat Messages - Full height */}
            <div className="chat-messages">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`message ${message.sender === 'user' ? 'user' : 'bot'}`}
                >
                  <div className="msg-content">
                    <div className="msg-text">{message.text}</div>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="message bot">
                  <div className="msg-content">
                    <div className="typing">
                      <span>●</span>
                      <span>●</span>
                      <span>●</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area Only - DeepSeek Style */}
            <div className="chat-input">
              <form onSubmit={handleSendMessage}>
                <div className="input-wrapper">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your question..."
                    disabled={isLoading}
                    autoFocus={isMobile}
                  />
                  <button
                    type="submit"
                    className="send-btn"
                    disabled={!inputMessage.trim() || isLoading}
                  >
                    {isLoading ? '...' : '↑'}
                  </button>
                </div>
              </form>
              {/* <p className="input-hint">
                You can ask about skills, projects, experience, education, or contact information.
              </p> */}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Chat Toggle Button */}
      {isMobile && !isChatOpen && (
        <button 
          className="chat-toggle-btn"
          onClick={() => setIsChatOpen(true)}
        >
          💬
        </button>
      )}
    </div>
  );
}

export default App;