
import React, { Component } from "react";

class ErrorBoundary extends Component {

  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("HydraVeyra Error:", error);
    console.error("Error Information:", errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false
    });
  };

  render() {

    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">

          <div className="max-w-md text-center bg-slate-900 border border-slate-700 rounded-2xl p-8">

            <div className="text-5xl mb-5">⚠️</div>

            <h1 className="text-2xl font-bold text-white mb-3">
              Something Went Wrong!
            </h1>

            <p className="text-slate-400 mb-6">
              HydraVeyra encountered an unexpected error.
              Please try again.
            </p>

            <button
              onClick={this.handleRetry}
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-lg"
            >
              Try Again
            </button>

            <button
              onClick={() => window.location.reload()}
              className="block mx-auto mt-4 text-slate-400"
            >
              Reload Application
            </button>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
