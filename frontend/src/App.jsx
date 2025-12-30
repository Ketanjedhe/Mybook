import AppRoutes from "./routes/AppRoutes";
import "./App.css";
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <ErrorBoundary>
        <AppRoutes />
      </ErrorBoundary>
    </div>
  );
}

export default App;
