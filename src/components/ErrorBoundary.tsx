import {Component, ErrorInfo, ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-12 max-w-2xl rounded-xl border border-red-200 bg-red-50 p-6 text-red-900">
          <h2 className="font-editorial text-lg font-semibold">
            Unable to load shared comments
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-red-800">
            Something went wrong while connecting to the database. Please refresh
            the page and try again.
          </p>
          <button
            type="button"
            onClick={() => this.setState({hasError: false, message: ''})}
            className="mt-4 inline-flex h-10 items-center rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
