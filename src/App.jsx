import { BrowserRouter as Router } from "react-router-dom";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./layouts/Layout";
import AppRoutes from "./router";

export default function App() {
  return (
    <ErrorBoundary>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Router>
            <Layout>
              <AppRoutes />
            </Layout>
          </Router>
        </MotionConfig>
      </LazyMotion>
    </ErrorBoundary>
  );
}
