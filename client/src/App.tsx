import { Redirect, Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import AboutUs from "./pages/AboutUs";
import CaseStudy from "./pages/CaseStudy";
import Home from "./pages/Home";
import LedgerCaseStudy from "./pages/LedgerCaseStudy";
import LedgerProduct from "./pages/LedgerProduct";
import NotFound from "./pages/NotFound";
import Work from "./pages/Work";

export default function App() {
  return (
    <ErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/zorbit-ledger" component={LedgerProduct} />
        <Route path="/work" component={Work} />
        <Route path="/about" component={AboutUs} />
        <Route path="/founder"><Redirect to="/about#founder" replace /></Route>
        <Route path="/case-studies/zorbit-ledger" component={LedgerCaseStudy} />
        <Route path="/case-studies/:slug" component={CaseStudy} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}
