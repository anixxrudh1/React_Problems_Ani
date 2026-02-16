import { useTemperatureConverter } from '../hooks/useTemperatureConverter';
import { TemperatureInput } from './TemperatureInput';
import '../styles/TemperatureConverter.css';


export const TemperatureConverter = () => {
  const {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  } = useTemperatureConverter();

  return (
    <div className="converter-container">
      <h1>Temperature Converter</h1>

      <TemperatureInput
        celsius={celsius}
        fahrenheit={fahrenheit}
        onCelsiusChange={handleCelsiusChange}
        onFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
};
