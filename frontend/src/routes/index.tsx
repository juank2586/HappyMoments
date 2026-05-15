import { Routes, Route } from 'react-router-dom';
import { Home } from '../pages/Home';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<Home />} />
      <Route path="/products" element={<Home />} />
      <Route path="/contact" element={<Home />} />
    </Routes>
  );
};