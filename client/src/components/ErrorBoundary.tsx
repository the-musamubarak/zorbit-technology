import { EMAIL } from "@/data/site";
import { Component, type ReactNode } from "react";

type State = { hasError: boolean };

export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="page-head not-found">
        <div className="shell">
          <h1>This page stopped working.</h1>
          <p>Reload to try again. If it keeps happening, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <div className="actions"><button type="button" className="button button-primary" onClick={() => window.location.reload()}>Reload page</button></div>
        </div>
      </main>
    );
  }
}
