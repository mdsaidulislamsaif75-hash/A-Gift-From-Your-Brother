import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Something went wrong.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFFAFC] px-6 py-12 text-[#49354F]">
          <div className="max-w-md w-full rounded-3xl bg-white/90 border border-[#D6A0B5]/40 p-8 text-center shadow-xl">
            <h2 className="font-serif-display text-2xl font-semibold mb-3">
              A Moment Please
            </h2>
            <p className="text-sm text-[#49354F]/80 mb-6 leading-relaxed">
              We encountered an unexpected interruption while loading your birthday gift.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#49354F] text-[#FFFAFC] text-sm font-medium hover:bg-[#5B4163] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
