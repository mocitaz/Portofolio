// src/components/ErrorBoundary.jsx
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('ErrorBoundary:', error, info); }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, border: '1px solid var(--border-color)', borderRadius: 12, background: 'var(--surface-color)', color: 'var(--primary-text-color)' }}>
          <h3>Oops, an error occurred.</h3>
          <p style={{ opacity: 0.8, fontSize: 14 }}>{String(this.state.error || '')}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => { this.setState({ hasError: false, error: null }); }} className="btn">Try again</button>
            <button onClick={() => window.location.reload()} className="btn ghost">Refresh</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

