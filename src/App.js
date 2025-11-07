import React, { useEffect } from 'react';
import './App.css';
import Chatbot from './Chatbot';

function App() {
  useEffect(() => {
    document.title = 'Globonexo';
  }, []);

  return (
    <Chatbot />
  );
}

export default App;
