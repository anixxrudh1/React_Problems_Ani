/**
 * TemperatureInput Component
 * Displays temperature input fields
 * @param {Number} celsius - Celsius value
 * @param {Number} fahrenheit - Fahrenheit value
 * @param {Function} onCelsiusChange - Handler for Celsius input
 * @param {Function} onFahrenheitChange - Handler for Fahrenheit input
 */
export const TemperatureInput = ({
  celsius,
  fahrenheit,
  onCelsiusChange,
  onFahrenheitChange,
}) => {
  return (
    <div className="temperature-inputs">
      <div className="input-group">
        <label>Celsius:</label>
        <input
          type="number"
          value={celsius}
          onChange={onCelsiusChange}
          placeholder="Enter temperature"
        />
      </div>

      <div className="input-group">
        <label>Fahrenheit:</label>
        <input
          type="number"
          value={fahrenheit}
          onChange={onFahrenheitChange}
          placeholder="Enter temperature"
        />
      </div>
    </div>
  );
};
