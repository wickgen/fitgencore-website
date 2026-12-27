import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("Application error boundary caught:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-black text-white flex flex-col items-center justify-center px-6 text-center">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold tracking-[0.22em] text-zinc-300 uppercase mb-6">
            FITGENCORE
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white mb-3">
            Something Went Wrong
          </h1>
          <p className="font-sans text-sm text-zinc-400 max-w-md leading-relaxed mb-8">
            An unexpected display error occurred. Reload the page to continue.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-full bg-white text-black hover:bg-zinc-200 font-display font-semibold uppercase tracking-wider text-xs px-6 py-3 transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-black font-display font-semibold uppercase tracking-wider text-xs px-6 py-3 transition-colors"
            >
              Back to Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
