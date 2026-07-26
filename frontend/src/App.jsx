// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages & Components
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
      {/* Public Route (No Sidebar/Navbar) */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes Wrapper */}
      <Route element={<ProtectedRoute />}>
        
        {/* Layout Wrapper (Adds Sidebar & Navbar around the Outlet) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Future Routes */}
          {/* <Route path="/products" element={<Products />} /> */}
          {/* <Route path="/categories" element={<Categories />} /> */}
          {/* <Route path="/transactions" element={<Transactions />} /> */}
          
          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
        
      </Route>

      {/* Catch-all 404 Route */}
      <Route 
        path="*" 
        element={<h1 className="p-8 text-2xl font-bold text-center mt-10">404 - Page Not Found</h1>} 
      />
    </Routes>
  );
}

export default App;