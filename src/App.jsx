import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/dashboard/Users';
import Orders from './pages/dashboard/Orders';
import Products from './pages/dashboard/Products';
import Shops from './pages/dashboard/Shops';
import Notifications from './pages/dashboard/Notifications';
import Settings from './pages/dashboard/Settings';

function PrivateRoute({ children }) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}>
          <Route index element={<Navigate to="users" replace />} />
          <Route path="users" element={<Users />} />
          <Route path="orders"          element={<Orders />} />
          <Route path="products"        element={<Products />} />
          <Route path="shops"           element={<Shops />} />
          <Route path="notifications"      element={<Notifications />} />
          <Route path="settings"           element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
