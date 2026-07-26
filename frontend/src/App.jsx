import { Routes, Route, Navigate } from 'react-router-dom';

// Import your newly created pages and components
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    // We add some base Tailwind classes here for a clean app background
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes (Everything inside this wrapper requires a token) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* You will add these routes later */}
          {/* <Route path="/products" element={<Products />} /> */}
          {/* <Route path="/categories" element={<Categories />} /> */}
          
          {/* If an authenticated user goes to "/", send them to the dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* Catch-all 404 Route for unknown URLs */}
        <Route 
          path="*" 
          element={<h1 className="p-8 text-2xl font-bold text-center mt-10">404 - Page Not Found</h1>} 
        />
      </Routes>
    </div>
  );
}

export default App;