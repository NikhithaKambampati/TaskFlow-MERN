import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('TaskFlow UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ maxWidth: 640, margin: '12vh auto', padding: 24, fontFamily: 'system-ui, sans-serif' }}>
          <h1>Something went wrong</h1>
          <p>TaskFlow hit an unexpected display error. Refresh the page to try again.</p>
          <button onClick={() => window.location.reload()}>Refresh TaskFlow</button>
        </main>
      );
    }
    return this.props.children;
  }
}
