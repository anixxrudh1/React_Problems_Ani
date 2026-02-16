import { useState, useRef, useEffect } from 'react';

/**
 * Custom hook for focus tracking and message history
 * @returns {Object} - Contains message state, focus count, input ref, and handlers
 */
export const useFocusTracker = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);
  
  const inputRef = useRef(null);
  const historyRef = useRef([]); // Track history in ref (no re-render)

  useEffect(() => {
    // Update history ref whenever messages change
    historyRef.current = messages;
  }, [messages]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      inputRef.current = null;
    };
  }, []);

  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSubmit = () => {
    if (message.trim()) {
      setMessages([...messages, message]);
      setMessage('');
    }
  };

  const handleFocus = () => {
    setFocusCount(focusCount + 1);
  };

  const handleFocusButton = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return {
    message,
    messages,
    focusCount,
    inputRef,
    historyRef,
    handleInputChange,
    handleSubmit,
    handleFocus,
    handleFocusButton,
  };
};
