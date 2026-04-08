import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Bot, User as UserIcon } from 'lucide-react';

const AIChatbot = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'bot',
            text: 'Hello! I\'m your AI Career Counselor. How can I help you today?',
            timestamp: new Date()
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getBotResponse = (input) => {
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('resume') || lowerInput.includes('cv')) {
            return "For your resume, focus on quantifying your achievements. Use action verbs and tailor it to the job description. I can analyze your resume if you upload it in the Resume Analyzer section.";
        }
        if (lowerInput.includes('career') || lowerInput.includes('job')) {
            return "To find the right career, consider your strengths and interests. Have you taken our Psychometric Test? It can suggest roles like Data Scientist or UX Designer based on your profile.";
        }
        if (lowerInput.includes('skill') || lowerInput.includes('learn')) {
            return "Continuous learning is key. I recommend checking out our Career Roadmap to see what skills are in demand for your target role.";
        }
        if (lowerInput.includes('salary') || lowerInput.includes('money')) {
            return "Salaries vary by location and role. Tech roles like Software Engineering often start high. Check the Job Suggestions page for real-time salary data.";
        }
        if (lowerInput.includes('interview')) {
            return "For interviews, practice the STAR method (Situation, Task, Action, Result). Be ready to discuss your projects and problem-solving skills.";
        }
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return "Hello there! Ready to explore your career options?";
        }

        return "That's an interesting question. While I'm an AI, I suggest exploring our Dashboard for personalized insights. Can you be more specific about what you're looking for?";
    };

    const handleSend = () => {
        if (!inputText.trim()) return;

        const userMessage = {
            id: messages.length + 1,
            sender: 'user',
            text: inputText,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsTyping(true);

        // Simulate processing time
        setTimeout(() => {
            const responseText = getBotResponse(userMessage.text);
            const botMessage = {
                id: messages.length + 2,
                sender: 'bot',
                text: responseText,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleVoiceInput = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInputText(transcript);
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    const quickQuestions = [
        'What career suits me?',
        'How to improve my resume?',
        'Suggest learning paths',
        'Job market trends'
    ];

    return (
        <div style={{ paddingTop: '80px', height: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
            <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '900px', paddingBottom: '2rem' }}>
                {/* Header */}
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <Bot size={32} color="#6366f1" />
                        <h1 style={{ fontSize: '2rem' }}>AI Career <span className="gradient-text">Counselor</span></h1>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Get personalized career guidance powered by AI</p>
                </div>

                {/* Chat Container */}
                <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', maxHeight: 'calc(100vh - 300px)' }}>
                    {/* Messages Area */}
                    <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className="animate-fade-in"
                                style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    alignItems: 'flex-start',
                                    flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
                                }}
                            >
                                {/* Avatar */}
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: message.sender === 'bot' ? 'var(--gradient-main)' : 'var(--border-light)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}>
                                    {message.sender === 'bot' ? <Bot size={20} color="white" /> : <UserIcon size={20} color="white" />}
                                </div>

                                {/* Message Bubble */}
                                <div style={{
                                    maxWidth: '70%',
                                    padding: '1rem 1.25rem',
                                    borderRadius: message.sender === 'user' ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                                    background: message.sender === 'bot' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(236, 72, 153, 0.1)',
                                    border: `1px solid ${message.sender === 'bot' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(236, 72, 153, 0.2)'}`,
                                }}>
                                    <p style={{ margin: 0, lineHeight: '1.5' }}>{message.text}</p>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Typing Indicator */}
                        {isTyping && (
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: 'var(--gradient-main)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <Bot size={20} color="white" />
                                </div>
                                <div style={{
                                    padding: '1rem 1.25rem',
                                    borderRadius: '20px 20px 20px 5px',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    border: '1px solid rgba(99, 102, 241, 0.2)',
                                }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <div className="typing-dot"></div>
                                        <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
                                        <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Questions */}
                    {messages.length === 1 && (
                        <div style={{ padding: '0 2rem 1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {quickQuestions.map((question, index) => (
                                <button
                                    key={index}
                                    onClick={() => setInputText(question)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        background: 'var(--bg-white-05)',
                                        border: '1px solid var(--border-light)',
                                        borderRadius: '20px',
                                        fontSize: '0.85rem',
                                        color: 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)';
                                        e.currentTarget.style.borderColor = '#6366f1';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'var(--bg-white-05)';
                                        e.currentTarget.style.borderColor = 'var(--border-light)';
                                    }}
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Area */}
                    <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border-light)' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                            <div style={{ flex: 1, position: 'relative' }}>
                                <textarea
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Type your message..."
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        paddingRight: '3rem',
                                        background: 'var(--bg-white-05)',
                                        border: '1px solid var(--border-light)',
                                        borderRadius: '12px',
                                        color: 'var(--text-primary)',
                                        fontSize: '1rem',
                                        resize: 'none',
                                        minHeight: '50px',
                                        maxHeight: '120px',
                                        fontFamily: 'inherit'
                                    }}
                                    rows={1}
                                />
                            </div>

                            <button
                                onClick={handleVoiceInput}
                                className="btn btn-outline"
                                style={{
                                    padding: '0.75rem',
                                    borderRadius: '12px',
                                    background: isListening ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
                                    borderColor: isListening ? '#ef4444' : 'rgba(255,255,255,0.2)'
                                }}
                                title="Voice input"
                            >
                                <Mic size={20} color={isListening ? '#ef4444' : 'white'} className={isListening ? 'animate-pulse' : ''} />
                            </button>

                            <button
                                onClick={handleSend}
                                disabled={!inputText.trim()}
                                className="btn btn-primary"
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '12px',
                                    opacity: !inputText.trim() ? 0.5 : 1,
                                    cursor: !inputText.trim() ? 'not-allowed' : 'pointer'
                                }}
                            >
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Typing Animation */}
                <style>{`
          .typing-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #6366f1;
            animation: typing 1.4s infinite;
          }
          @keyframes typing {
            0%, 60%, 100% { transform: translateY(0); opacity: 0.7; }
            30% { transform: translateY(-10px); opacity: 1; }
          }
          .animate-pulse {
            animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
          }
        `}</style>
            </div>
        </div>
    );
};

export default AIChatbot;

