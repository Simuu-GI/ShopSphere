import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ShopSphere ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#0B0B0C] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#E5E5E5] bg-[#F4F4F4] p-8 text-center space-y-4 shadow-xl">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B0B0C] text-white text-lg font-black">
              ✦
            </div>
            <h2 className="text-xl font-black tracking-tight text-[#0B0B0C]">
              ShopSphere Restored
            </h2>
            <p className="text-xs text-[#737373] leading-relaxed">
              A temporary display error was safely intercepted. Click below to refresh your view.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false });
                  window.location.reload();
                }}
                className="w-full rounded-full bg-[#0B0B0C] px-6 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-[#171717] transition"
              >
                Reload Experience
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
