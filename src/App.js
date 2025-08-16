import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // State management using useState
  const [count, setCount] = useState(0);
  const [stepSize, setStepSize] = useState(1);
  const [allowNegative, setAllowNegative] = useState(false);
  const [upperBound, setUpperBound] = useState(100);
  const [lowerBound, setLowerBound] = useState(-50);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastAction, setLastAction] = useState('');

  // Load state from localStorage on component mount
  useEffect(() => {
    const savedCount = localStorage.getItem('counterValue');
    const savedStepSize = localStorage.getItem('stepSize');
    const savedAllowNegative = localStorage.getItem('allowNegative');
    const savedUpperBound = localStorage.getItem('upperBound');
    const savedLowerBound = localStorage.getItem('lowerBound');

    if (savedCount !== null) setCount(parseInt(savedCount));
    if (savedStepSize !== null) setStepSize(parseInt(savedStepSize));
    if (savedAllowNegative !== null) setAllowNegative(JSON.parse(savedAllowNegative));
    if (savedUpperBound !== null) setUpperBound(parseInt(savedUpperBound));
    if (savedLowerBound !== null) setLowerBound(parseInt(savedLowerBound));
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('counterValue', count);
    localStorage.setItem('stepSize', stepSize);
    localStorage.setItem('allowNegative', allowNegative);
    localStorage.setItem('upperBound', upperBound);
    localStorage.setItem('lowerBound', lowerBound);
  }, [count, stepSize, allowNegative, upperBound, lowerBound]);

  // Event handlers with enhanced feedback
  const handleIncrement = () => {
    if (count + stepSize <= upperBound) {
      setCount(count + stepSize);
      setLastAction('incremented');
      if (count + stepSize === upperBound) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      }
    }
  };

  const handleDecrement = () => {
    if (allowNegative || count - stepSize >= 0) {
      if (count - stepSize >= lowerBound) {
        setCount(count - stepSize);
        setLastAction('decremented');
        if (count - stepSize === lowerBound) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 2000);
        }
      }
    }
  };

  const handleReset = () => {
    setCount(0);
    setLastAction('reset');
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  };

  const handleStepSizeChange = (e) => {
    const newStepSize = parseInt(e.target.value) || 1;
    setStepSize(Math.max(1, newStepSize));
    setLastAction('step-changed');
  };

  const handleUpperBoundChange = (e) => {
    const newUpperBound = parseInt(e.target.value) || 100;
    setUpperBound(newUpperBound);
    if (count > newUpperBound) {
      setCount(newUpperBound);
    }
    setLastAction('bound-changed');
  };

  const handleLowerBoundChange = (e) => {
    const newLowerBound = parseInt(e.target.value) || -50;
    setLowerBound(newLowerBound);
    if (count < newLowerBound) {
      setCount(newLowerBound);
    }
    setLastAction('bound-changed');
  };

  // Conditional rendering - determine button states
  const isIncrementDisabled = count + stepSize > upperBound;
  const isDecrementDisabled = (!allowNegative && count - stepSize < 0) || count - stepSize < lowerBound;

  // Dynamic styling based on state
  const getCounterColor = () => {
    if (count === 0) return '#6b7280';
    if (count > 0) return '#10b981';
    return '#ef4444';
  };

  const getCounterSize = () => {
    const absCount = Math.abs(count);
    if (absCount >= 100) return '4.5rem';
    if (absCount >= 50) return '4rem';
    return '3.5rem';
  };

  const getCounterEmoji = () => {
    if (count === 0) return '🎯';
    if (count > 0) return '📈';
    return '📉';
  };

  const getStatusMessage = () => {
    if (count === 0) return 'Ready to count!';
    if (count > 0) return `Great! You've counted up to ${count}`;
    return `You're at ${count} - keep going!`;
  };

  return (
    <div className="App">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="confetti-container">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#10b981', '#ef4444'][Math.floor(Math.random() * 5)]
              }}
            />
          ))}
        </div>
      )}

      <header className="App-header">
        <h1>🎯 Interactive Counter App</h1>
        <p>A React project  </p>
      </header>

      <main className="counter-container">
        {/* Counter Display */}
        <div className="counter-display">
          <div className="counter-emoji">{getCounterEmoji()}</div>
          <h2 
            className="counter-value"
            style={{ 
              color: getCounterColor(),
              fontSize: getCounterSize(),
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            {count}
          </h2>
          <p className="counter-label">Current Value</p>
          <p className="counter-status">{getStatusMessage()}</p>
        </div>

        {/* Control Buttons */}
        <div className="button-group">
          <button 
            className={`control-btn decrement-btn ${isDecrementDisabled ? 'disabled' : ''}`}
            onClick={handleDecrement}
            disabled={isDecrementDisabled}
            title={isDecrementDisabled ? 'Cannot decrement further' : 'Decrease counter'}
          >
            ➖ Decrement
          </button>
          
          <button 
            className="control-btn reset-btn"
            onClick={handleReset}
            title="Reset counter to zero"
          >
            🔄 Reset
          </button>
          
          <button 
            className={`control-btn increment-btn ${isIncrementDisabled ? 'disabled' : ''}`}
            onClick={handleIncrement}
            disabled={isIncrementDisabled}
            title={isIncrementDisabled ? 'Cannot increment further' : 'Increase counter'}
          >
            ➕ Increment
          </button>
        </div>

        {/* Settings Panel */}
        <div className="settings-panel">
          <h3>⚙️ Settings</h3>
          
          <div className="setting-group">
            <label htmlFor="stepSize">Step Size:</label>
            <input
              id="stepSize"
              type="number"
              min="1"
              value={stepSize}
              onChange={handleStepSizeChange}
              className="setting-input"
              title="How much to increment/decrement by"
            />
          </div>

          <div className="setting-group">
            <label htmlFor="upperBound">Upper Bound:</label>
            <input
              id="upperBound"
              type="number"
              value={upperBound}
              onChange={handleUpperBoundChange}
              className="setting-input"
              title="Maximum value the counter can reach"
            />
          </div>

          <div className="setting-group">
            <label htmlFor="lowerBound">Lower Bound:</label>
            <input
              id="lowerBound"
              type="number"
              value={lowerBound}
              onChange={handleLowerBoundChange}
              className="setting-input"
              title="Minimum value the counter can reach"
            />
          </div>

          <div className="setting-group checkbox-group">
            <label htmlFor="allowNegative">
              <input
                id="allowNegative"
                type="checkbox"
                checked={allowNegative}
                onChange={(e) => setAllowNegative(e.target.checked)}
                className="setting-checkbox"
              />
              Allow Negative Values
            </label>
          </div>
        </div>

        {/* Status Information */}
        <div className="status-info">
          <div className="status-item">
            <span className="status-label">Bounds:</span>
            <span className="status-value">
              {lowerBound} to {upperBound}
            </span>
          </div>
          <div className="status-item">
            <span className="status-label">Step:</span>
            <span className="status-value">{stepSize}</span>
          </div>
          <div className="status-item">
            <span className="status-label">Negative Values:</span>
            <span className="status-value">
              {allowNegative ? '✅ Allowed' : '❌ Not Allowed'}
            </span>
          </div>
          <div className="status-item">
            <span className="status-label">Last Action:</span>
            <span className="status-value">
              {lastAction ? lastAction.charAt(0).toUpperCase() + lastAction.slice(1) : 'None'}
            </span>
          </div>
        </div>

        {/* Animation Indicator */}
        <div className="animation-indicator">
          <div className={`pulse ${count !== 0 ? 'active' : ''}`}></div>
          <span>Counter is {count === 0 ? 'at zero' : count > 0 ? 'positive' : 'negative'}</span>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button 
            className="quick-btn"
            onClick={() => setCount(10)}
            title="Set counter to 10"
          >
            Set to 10
          </button>
          <button 
            className="quick-btn"
            onClick={() => setCount(50)}
            title="Set counter to 50"
          >
            Set to 50
          </button>
          <button 
            className="quick-btn"
            onClick={() => setCount(100)}
            title="Set counter to 100"
          >
            Set to 100
          </button>
        </div>
      </main>

      <footer className="App-footer">
        <p>Built with React • State Management • Event Handling • Conditional Rendering</p>
      </footer>
    </div>
  );
}

export default App;
