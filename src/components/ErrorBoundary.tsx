import { Component, ReactNode, ErrorInfo } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 to-slate-900/50" />

          <div className="relative z-10 text-center space-y-8 max-w-2xl px-6">
            {/* Error icon */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex justify-center"
            >
              <div className="relative p-6 rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 border border-red-500/40">
                <AlertTriangle size={48} className="text-red-500" />
              </div>
            </motion.div>

            {/* Error message */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-black text-white">
                Oops! Something went wrong
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
              </p>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-6 p-4 bg-slate-800/50 rounded-lg text-left border border-slate-700/50">
                  <summary className="cursor-pointer font-mono text-sm text-slate-400 hover:text-slate-300">
                    Error Details
                  </summary>
                  <pre className="mt-4 overflow-auto text-xs text-red-400 max-h-40">
                    {this.state.error.toString()}
                  </pre>
                </details>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={this.resetError}
                className="group relative px-8 py-4 font-bold text-lg rounded-xl overflow-hidden text-white bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/40 transition-all"
              >
                <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <RefreshCw size={20} />
                  Try Again
                </span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/"
                className="group relative px-8 py-4 font-bold text-lg rounded-xl overflow-hidden border-2 border-slate-600 hover:border-primary text-slate-300 hover:text-white hover:bg-primary/10 transition-all"
              >
                Go Home
              </motion.a>
            </div>
          </div>
        </motion.div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
