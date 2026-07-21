import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeRates, setExchangeRates] = useState({});
  const [convertedAmount, setConvertedAmount] = useState(0);

  useEffect(() => {
    const apiUrl = `https://v6.exchangerate-api.com/v6/f9a9e0e00af52620eb04df15/latest/${fromCurrency}`;

    axios
      .get(apiUrl)
      .then((response) => {
        setExchangeRates(response.data.conversion_rates);
      })
      .catch((error) => {
        console.error("Error fetching exchange rates:", error);
      });
  }, [fromCurrency]);

  useEffect(() => {
    if (exchangeRates && exchangeRates[toCurrency]) {
      const conversionRate = exchangeRates[toCurrency];
      setConvertedAmount(amount * conversionRate);
    }
  }, [amount, fromCurrency, toCurrency, exchangeRates]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    switch (name) {
      case "amount":
        setAmount(Number(value));
        break;

      case "fromcurrency":
        setFromCurrency(value);
        break;

      case "tocurrency":
        setToCurrency(value);
        break;

      default:
        break;
    }
  };

  return (
    <div className="card">
      <h1 className="text-6xl">Currency Converter</h1>

      
      <div className="input-container">
        <label>Amount :</label>
        <input
          type="number"
          name="amount"
          value={amount}
          onChange={handleChange}
          className="input-field"
        />
      </div>

      
      <div className="input-container">
        <label>From Currency :</label>
        <select
          name="fromcurrency"
          value={fromCurrency}
          onChange={handleChange}
          className="input-field"
        >
          {Object.keys(exchangeRates).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>

      
      <div className="input-container">
        <label>To Currency :</label>
        <select
          name="tocurrency"
          value={toCurrency}
          onChange={handleChange}
          className="input-field"
        >
          {Object.keys(exchangeRates).map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>


      <div className="output">
        <h2>
          Converted Amount :{" "}
          {convertedAmount ? convertedAmount.toFixed(2) : "0.00"}
        </h2>
      </div>
      
    </div>
  );
}

export default App;