import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Login } from './pages/Login/Login';
import { PublicRegister } from './pages/Register/PublicRegister';
import { OrderForm } from './pages/Orders/OrderForm';
import { OrderList } from './pages/Orders/OrderList';
import { UserDetail } from './pages/Users/UserDetail';
import { UserForm } from './pages/Users/UserForm';
import { UserList } from './pages/Users/UserList';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<PublicRegister />} />
            <Route element={<AppShell />}>
              <Route path="/" element={<Navigate to="/users" replace />} />
              <Route path="/users" element={<UserList />} />
              <Route path="/users/new" element={<UserForm />} />
              <Route path="/users/:id/edit" element={<UserForm />} />
              <Route path="/users/:id" element={<UserDetail />} />
              <Route path="/orders" element={<OrderList />} />
              <Route path="/orders/new" element={<OrderForm />} />
              <Route path="/orders/:id/edit" element={<OrderForm />} />
            </Route>
            <Route path="*" element={<Navigate to="/users" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
