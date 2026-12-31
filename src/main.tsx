import { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  error: Error | null;
}

class RootErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('App render error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#F6EFE1',
            color: '#2A1B12',
            padding: '24px',
            fontFamily: 'serif',
            textAlign: 'center',
          }}
        >
          <div>
            <h1 style={{ fontSize: '20px', color: '#9E2018', marginBottom: '12px' }}>
              页面加载遇到异常
            </h1>
            <p style={{ fontSize: '14px', color: '#5C4430', marginBottom: '16px' }}>
              {this.state.error.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                border: '1px solid #9E2018',
                backgroundColor: '#B82B22',
                color: '#FFF9EE',
                padding: '8px 20px',
                cursor: 'pointer',
              }}
            >
              刷新重试
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  );
}
