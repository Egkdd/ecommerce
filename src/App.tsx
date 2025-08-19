import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout";
import {
  AboutPage,
  CartPage,
  CatalogPage,
  ConfirmationPage,
  ContactPage,
  HomePage,
  OrderPage,
  ProductPage,
} from "./pages";
import Auth from "./components/Auth";

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-center" />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/order-confirmation" element={<ConfirmationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/orders" element={<OrderPage />} />
          <Route path="/product/:productId" element={<ProductPage />} />
          <Route path="/auth" element={<Auth />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
