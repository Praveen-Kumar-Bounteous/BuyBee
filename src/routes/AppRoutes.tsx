import MainLayout from '@/layout/MainLayout';
import HomePage from '@/pages/HomePage';
import ProductPage from '@/pages/ProductPage';
import { Routes, Route, Navigate } from 'react-router-dom';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />


        <Route path="*" element={<Navigate to="/" replace />} />
        
      </Route>
    </Routes>
  );
};

export default AppRoutes;