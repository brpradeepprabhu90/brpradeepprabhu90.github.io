import React, { Component } from 'react';

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully show visual fallback if WebGL context crashes or is blocked
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
