import React, { useState, useEffect } from 'react';
import './App.css';

const quotes = [
  { text: "La vida es lo que pasa mientras estás ocupado haciendo otros planes.", author: "John Lennon" },
  { text: "El único modo de hacer un gran trabajo es amar lo que haces.", author: "Steve Jobs" },
  { text: "No cuentes los días, haz que los días cuenten.", author: "Muhammad Ali" },
  { text: "Sé tú mismo; todos los demás ya están ocupados.", author: "Oscar Wilde" },
  { text: "El éxito es ir de fracaso en fracaso sin perder el entusiasmo.", author: "Winston Churchill" }
];

const colors = ['#16a085', '#27ae60', '#2c3e50', '#f39c12', '#e74c3c', '#9b59b6', '#FB6964', '#342224'];

function App() {
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [color, setColor] = useState('#16a085');

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setQuote(quotes[randomIndex]);
    setColor(randomColor);
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div className="App" style={{ backgroundColor: color }}>
      <div id="quote-box" style={{ color: color }}>
        <p id="text">"{quote.text}"</p>
        <p id="author">- {quote.author}</p>
        <button id="new-quote" onClick={getRandomQuote} style={{ backgroundColor: color }}>
          Nueva cita
        </button>
        <a
          id="tweet-quote"
          href={`https://twitter.com/intent/tweet?text="${quote.text}" - ${quote.author}`}
          target="_top"
          style={{ color: color }}
        >
          Tuitear
        </a>
      </div>
    </div>
  );
}

export default App;