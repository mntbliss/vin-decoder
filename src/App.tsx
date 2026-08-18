import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import VariablesPage from './pages/VariablesPage';
import VariableDetailPage from './pages/VariableDetailPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/variables" element={<VariablesPage />} />
        <Route path="/variables/:variableId" element={<VariableDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
