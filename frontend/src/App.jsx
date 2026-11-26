import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const initialProducts = [
  { id: 1, productName: "Studio Headphones", category: "electronics", price: 89.99, quantity: 42, sku: "EL-2048", color: "violet" },
  { id: 2, productName: "Ceramic Pour-over Set", category: "stationery", price: 34.5, quantity: 8, sku: "HM-1082", color: "orange" },
  { id: 3, productName: "Everyday Backpack", category: "clothing", price: 64, quantity: 26, sku: "CL-3091", color: "blue" },
  { id: 4, productName: "Organic Matcha Powder", category: "grocery", price: 22.95, quantity: 5, sku: "GR-4410", color: "green" },
  { id: 5, productName: "Wireless Charging Stand", category: "electronics", price: 49, quantity: 31, sku: "EL-2053", color: "pink" },
  { id: 6, productName: "Linen Desk Planner", category: "stationery", price: 18, quantity: 14, sku: "ST-7721", color: "yellow" },
];

function readStoredValue(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [user, setUser] = useState(() => readStoredValue("stockroom-user", null));
  const [products, setProducts] = useState(() => readStoredValue("stockroom-products", initialProducts));

  useEffect(() => {
    if (user) localStorage.setItem("stockroom-user", JSON.stringify(user));
    else localStorage.removeItem("stockroom-user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("stockroom-products", JSON.stringify(products));
  }, [products]);

  const logout = () => setUser(null);

  if (!user) return <AuthPage onAuthenticated={setUser} />;

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={logout} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard products={products} user={user} />} />
          <Route path="/products" element={<Products products={products} setProducts={setProducts} />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/reports" element={<Reports products={products} />} />
          <Route path="/settings" element={<Settings user={user} onLogout={logout} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
