// src/App.jsx
import React, { useState, useEffect } from 'react'
import AppRoute from './router/AppRoute'
import Loading from './page/Loading'
import './App.css'

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="App">
      <AppRoute />
    </div>
  );
}

export default App;