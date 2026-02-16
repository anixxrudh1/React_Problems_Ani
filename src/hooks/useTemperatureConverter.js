import { useState, useEffect } from 'react';

/**
 * @returns {Object} - Contains celsius, fahrenheit, and handlers for temperature conversion
 */
export const useTemperatureConverter = () => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  useEffect(() => {
    if (celsius !== '') {
      const celsiusNum = parseFloat(celsius);
      const fahrenheitValue = (celsiusNum * 9/5) + 32;
      setFahrenheit(fahrenheitValue.toFixed(2));
    } else {
      setFahrenheit('');
    }
  }, [celsius]);

  useEffect(() => {
    if (fahrenheit !== '') {
      const fahrenheitNum = parseFloat(fahrenheit);
      const celsiusValue = (fahrenheitNum - 32) * 5/9;
      setCelsius(celsiusValue.toFixed(2));
    } else {
      setCelsius('');
    }
  }, [fahrenheit]);

  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);
  };

  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
};
