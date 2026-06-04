import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl font-bold mb-4">FIND Real Estate</h1>
          <p className="text-brand-accent text-lg mb-2">Something went wrong loading the tour.</p>
          <p className="text-gray-400 text-sm">Please refresh the page to try again.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
