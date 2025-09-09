import React, { createContext, useState, useContext, useEffect } from 'react';

const MessageContext = createContext();

export const MessageProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);

    // 添加消息
    const addMessage = (text, type = 'info', duration = 3000) => {
        const id = Date.now().toString();
        setMessages(prev => [...prev, { id, text, type }]);

        // 自动移除消息
        if (duration > 0) {
            setTimeout(() => {
                removeMessage(id);
            }, duration);
        }
    };

    // 移除消息
    const removeMessage = (id) => {
        setMessages(prev => prev.filter(msg => msg.id !== id));
    };

    return (
        <MessageContext.Provider value={{ addMessage, removeMessage }}>
            {children}
            {/* 消息容器 - 固定在顶部 */}
            <div className="global-messages">
                {messages.map((msg) => (
                    <Message
                        key={msg.id}
                        text={msg.text}
                        type={msg.type}
                        onClose={() => removeMessage(msg.id)}
                    />
                ))}
            </div>
        </MessageContext.Provider>
    );
};

// 消息组件
const Message = ({ text, type, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`message ${type}`}>
            <span>{text}</span>
            <button onClick={onClose} className="close-btn">×</button>
        </div>
    );
};

export const useMessage = () => {
    const context = useContext(MessageContext);
    if (!context) {
        throw new Error('useMessage must be used within a MessageProvider');
    }
    return context;
};