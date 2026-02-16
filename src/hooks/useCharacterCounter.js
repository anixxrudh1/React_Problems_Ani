import { useState, useEffect } from 'react';

/**
 * @param {Number} maxCharacters - Maximum character limit (default: 50)
 * @returns {Object} - Contains text, setText, characterCount, remainingCharacters, and isWarning
 */
export const useCharacterCounter = (maxCharacters = 50) => {
  const [text, setText] = useState('');
  const [characterCount, setCharacterCount] = useState(0);
  const [remainingCharacters, setRemainingCharacters] = useState(maxCharacters);
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    setCharacterCount(text.length);
    
    const remaining = maxCharacters - text.length;
    setRemainingCharacters(remaining);
    
    setIsWarning(remaining <= 10 && remaining >= 0);
  }, [text, maxCharacters]);

  const handleTextChange = (newText) => {
    if (newText.length <= maxCharacters) {
      setText(newText);
    }
  };

  return {
    text,
    setText: handleTextChange,
    characterCount,
    remainingCharacters,
    isWarning,
  };
};
