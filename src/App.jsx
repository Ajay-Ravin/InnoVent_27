import { AppProvider, useApp } from './context/AppContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function AppRouter() {
  const { isAuthenticated } = useApp();

  return isAuthenticated ? <Dashboard /> : <Login />;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}