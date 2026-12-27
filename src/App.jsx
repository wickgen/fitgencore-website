import { BrowserRouter as Router } from 'react-router-dom';
import Layout from './layouts/Layout';
import AppRoutes from './router';

export default function App() {
  return (
    <Router>
      <Layout>
        <AppRoutes />
      </Layout>
    </Router>
  );
}
