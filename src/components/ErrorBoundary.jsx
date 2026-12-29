import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMsg: error?.message || 'Unexpected rendering error.',
    };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMsg: '' });
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMsg: '' });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-rose-400/35 bg-rose-500/10 p-6 text-center space-y-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white">
              {this.props.title || 'Something went wrong in this panel'}
            </h3>
            <p className="text-xs text-rose-200/80 font-mono max-w-lg mx-auto break-words">
              {this.state.errorMsg}
            </p>
          </div>
          <button
            type="button"
            onClick={this.handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#090b10] hover:bg-zinc-200 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Recover Panel
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
