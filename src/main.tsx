import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

class AppErrorBoundary extends React.Component<React.PropsWithChildren, { error: string | null }> {
  state = { error: null as string | null };

  static getDerivedStateFromError(error: Error) {
    return { error: error.message || 'Неизвестная ошибка интерфейса' };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Lernova render error:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ minHeight: '100vh', boxSizing: 'border-box', padding: '48px 20px', background: '#090812', color: '#f5f2fb', fontFamily: 'Arial, sans-serif' }}>
          <section style={{ maxWidth: 620, margin: '8vh auto', padding: 24, background: '#141220', border: '1px solid #ffffff22', borderRadius: 16 }}>
            <h1 style={{ fontSize: 22 }}>LERNOVA: ошибка интерфейса</h1>
            <p style={{ color: '#aaa3b8', lineHeight: 1.6 }}>Приложение загрузилось, но один из компонентов завершился с ошибкой.</p>
            <pre style={{ color: '#c8a9ff', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{this.state.error}</pre>
            <button onClick={() => window.location.reload()} style={{ padding: '10px 14px', border: 0, borderRadius: 8, background: '#8856cb', color: 'white' }}>Перезагрузить</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Не найден элемент #root в index.html');
}
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
rootElement.dataset.appMounted = 'true';
