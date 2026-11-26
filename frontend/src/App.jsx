import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { apiRequest } from "./api";
import Navbar from "./component/Navbar";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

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
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState("");

  useEffect(() => {
    if (user) localStorage.setItem("stockroom-user", JSON.stringify(user));
    else localStorage.removeItem("stockroom-user");
  }, [user]);

  useEffect(() => {
    if (!user?.token) {
      setProducts([]);
      return undefined;
    }

    let cancelled = false;
    setProductsLoading(true);
    setProductsError("");

    apiRequest("/api/products", { token: user.token })
      .then((result) => {
        if (!cancelled) setProducts(result.data);
      })
      .catch((error) => {
        if (!cancelled) setProductsError(error.message);
      })
      .finally(() => {
        if (!cancelled) setProductsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user?.token]);

  const logout = () => setUser(null);

  if (!user) return <AuthPage onAuthenticated={setUser} />;

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={logout} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard products={products} user={user} />} />
          <Route path="/products" element={<Products products={products} setProducts={setProducts} user={user} loading={productsLoading} loadError={productsError} />} />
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
