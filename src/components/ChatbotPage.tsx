import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface Message {
    id: string;
    text: string;
    isBot: boolean;
    timestamp: Date;
}

export function ChatbotPage() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: t.chatbot.responses.greeting,
            isBot: true,
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const getBotResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase();

        // Skills responses
        if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('language') || lowerMessage.includes('compétence')) {
            return t.chatbot.responses.skills;
        }

        // Experience responses
        if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('job') || lowerMessage.includes('expérience') || lowerMessage.includes('travail')) {
            return t.chatbot.responses.experience;
        }

        // Interests responses
        if (lowerMessage.includes('interest') || lowerMessage.includes('hobby') || lowerMessage.includes('passion') || lowerMessage.includes('intérêt') || lowerMessage.includes('centre')) {
            return t.chatbot.responses.interests;
        }

        // Projects responses
        if (lowerMessage.includes('project') || lowerMessage.includes('portfolio') || lowerMessage.includes('built') || lowerMessage.includes('created') || lowerMessage.includes('projet') || lowerMessage.includes('constru')) {
            return t.chatbot.responses.projects;
        }

        // Contact/Collaboration
        if (lowerMessage.includes('contact') || lowerMessage.includes('hire') || lowerMessage.includes('collaborate') || lowerMessage.includes('email')) {
            return t.chatbot.responses.contact;
        }

        // Education
        if (lowerMessage.includes('education') || lowerMessage.includes('study') || lowerMessage.includes('degree') || lowerMessage.includes('university') || lowerMessage.includes('étude') || lowerMessage.includes('université')) {
            return t.chatbot.responses.education;
        }

        // Greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi ') || lowerMessage.includes('hey') || lowerMessage.includes('bonjour') || lowerMessage.includes('salut')) {
            return t.chatbot.responses.hello;
        }

        // Thanks
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks') || lowerMessage.includes('merci')) {
            return t.chatbot.responses.thanks;
        }

        // Default response
        return t.chatbot.responses.default[Math.floor(Math.random() * t.chatbot.responses.default.length)];
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: input,
            isBot: false,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate bot thinking time
        setTimeout(() => {
            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: getBotResponse(input),
                isBot: true,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, botResponse]);
            setIsTyping(false);
        }, 800);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="min-h-screen px-6 py-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-20 left-20 w-[350px] h-[350px] rounded-full blur-3xl"
                    style={{
                        background: 'radial-gradient(circle, #d4a5b4 0%, transparent 70%)',
                        opacity: isDark ? 0.1 : 0.15,
                    }}
                />
                <div
                    className="absolute bottom-20 right-20 w-[400px] h-[400px] rounded-full blur-3xl"
                    style={{
                        background: 'radial-gradient(circle, #7b9eb8 0%, transparent 70%)',
                        opacity: isDark ? 0.1 : 0.15,
                    }}
                />
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 text-center"
                >
                    <div className="flex items-center justify-center gap-3 mb-3">
                        <Bot
                            size={48}
                            style={{
                                color: isDark ? '#A0AEC0' : '#e07856',
                            }}
                        />
                        <h2
                            style={{
                                fontSize: '2.5rem',
                                background: isDark
                                    ? 'linear-gradient(135deg, #8896AB 0%, #A0AEC0 100%)'
                                    : 'linear-gradient(135deg, #e07856 0%, #a78295 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {t.chatbot.title}
                        </h2>
                    </div>
                    <p
                        className="text-sm"
                        style={{ color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(90, 58, 77, 0.7)' }}
                    >
                        {t.chatbot.subtitle}
                    </p>
                </motion.div>

                {/* Chat Container */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-3xl backdrop-blur-md overflow-hidden"
                    style={{
                        background: isDark ? 'rgba(45, 48, 71, 0.6)' : 'rgba(255, 255, 255, 0.5)',
                        boxShadow: isDark
                            ? '0 8px 30px rgba(0, 0, 0, 0.3)'
                            : '0 8px 30px rgba(224, 120, 86, 0.2)',
                    }}
                >
                    {/* Messages Area */}
                    <div className="h-[500px] overflow-y-auto p-6 space-y-4">
                        <AnimatePresence>
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className={`flex gap-3 ${message.isBot ? 'flex-row-reverse' : ''}`}
                                >
                                    {/* Avatar */}
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                                        style={{
                                            background: message.isBot
                                                ? 'linear-gradient(135deg, #8896AB, #6B7A99)'
                                                : 'linear-gradient(135deg, #e07856, #a78295)',
                                        }}
                                    >
                                        {message.isBot ? (
                                            <Bot size={20} className="text-white" />
                                        ) : (
                                            <User size={20} className="text-white" />
                                        )}
                                    </div>

                                    {/* Message Bubble - Messenger Style */}
                                    <div
                                        className="max-w-[70%] rounded-2xl px-4 py-3"
                                        style={{
                                            background: message.isBot
                                                ? 'linear-gradient(135deg, #8896AB, #6B7A99)'  // Dark mode gradient for bot
                                                : 'linear-gradient(135deg, #e07856, #a78295)',  // Light mode gradient for user
                                            color: '#fff',
                                            boxShadow: message.isBot
                                                ? '0 2px 8px rgba(136, 150, 171, 0.3)'
                                                : '0 2px 8px rgba(224, 120, 86, 0.3)',
                                        }}
                                    >
                                        <p className="text-sm leading-relaxed">{message.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex gap-3 flex-row-reverse"
                            >
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center"
                                    style={{
                                        background: 'linear-gradient(135deg, #8896AB, #6B7A99)',
                                    }}
                                >
                                    <Bot size={20} className="text-white" />
                                </div>
                                <div
                                    className="rounded-2xl px-4 py-3 flex gap-1"
                                    style={{
                                        background: 'linear-gradient(135deg, #8896AB, #6B7A99)',
                                    }}
                                >
                                    {[0, 1, 2].map((i) => (
                                        <motion.div
                                            key={i}
                                            className="w-2 h-2 rounded-full bg-white"
                                            animate={{ scale: [1, 1.3, 1] }}
                                            transition={{
                                                duration: 0.6,
                                                repeat: Infinity,
                                                delay: i * 0.2,
                                            }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div
                        className="p-4 border-t"
                        style={{
                            borderColor: isDark ? 'rgba(136, 150, 171, 0.2)' : 'rgba(224, 120, 86, 0.2)',
                            background: isDark ? 'rgba(45, 48, 71, 0.3)' : 'rgba(255, 255, 255, 0.3)',
                        }}
                    >
                        <div className="flex gap-2">
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder={t.chatbot.placeholder}
                                className={`flex-1 rounded-xl backdrop-blur-sm ${isDark ? 'text-white placeholder:text-white/50 border-white/10' : 'text-gray-900'
                                    }`}
                                style={{
                                    background: isDark ? 'rgba(45, 48, 71, 0.8)' : 'rgba(255, 255, 255, 0.7)',
                                }}
                            />
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    onClick={handleSend}
                                    disabled={!input.trim()}
                                    className="rounded-xl text-white px-6"
                                    style={{
                                        background: input.trim()
                                            ? isDark
                                                ? 'linear-gradient(135deg, #8896AB, #6B7A99)'
                                                : 'linear-gradient(135deg, #e07856, #a78295)'
                                            : isDark
                                                ? 'rgba(136, 150, 171, 0.3)'
                                                : 'rgba(224, 120, 86, 0.3)',
                                        boxShadow: input.trim()
                                            ? isDark
                                                ? '0 4px 15px rgba(136, 150, 171, 0.3)'
                                                : '0 4px 15px rgba(224, 120, 86, 0.3)'
                                            : 'none',
                                    }}
                                >
                                    <Send size={18} />
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Questions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-6"
                >
                    <p
                        className="text-xs text-center mb-3"
                        style={{ color: isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(90, 58, 77, 0.6)' }}
                    >
                        {t.chatbot.tryAsking}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {t.chatbot.quickQuestions.map((question, index) => (
                            <motion.button
                                key={index}
                                onClick={() => {
                                    setInput(question);
                                    setTimeout(handleSend, 100);
                                }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-4 py-2 rounded-full text-xs backdrop-blur-sm"
                                style={{
                                    background: isDark
                                        ? 'rgba(136, 150, 171, 0.15)'
                                        : 'rgba(224, 120, 86, 0.15)',
                                    color: isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(90, 58, 77, 0.8)',
                                    border: `1px solid ${isDark ? 'rgba(136, 150, 171, 0.3)' : 'rgba(224, 120, 86, 0.3)'
                                        }`,
                                }}
                            >
                                {question}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
