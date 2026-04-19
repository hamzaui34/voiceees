import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ChoosePlan from './pages/ChoosePlan';
import CustomizeExperience from './pages/CustomizeExperience';
import SecureCheckout from './pages/SecureCheckout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ChoosePlan />} />
          <Route path="customize" element={<CustomizeExperience />} />
          <Route path="checkout" element={<SecureCheckout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
