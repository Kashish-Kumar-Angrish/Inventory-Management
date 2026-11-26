import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../component/Icon";
import { apiRequest } from "../api";

const categories = ["All categories", "electronics", "grocery", "clothing", "stationery"];
const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function ProductModal({ product, onClose, onSave }) {
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const price = Number(formData.get("price"));
    const quantity = Number(formData.get("quantity"));
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 0) {
      setError("Enter a valid price and a whole-number quantity of 0 or more.");
      return;
    }

    onSave({
      productName: String(formData.get("productName")).trim(),
      category: formData.get("category"),
      price,
      quantity,
      sku: product?.sku || `ST-${Math.floor(1000 + Math.random() * 9000)}`,
      color: product?.color || ["violet", "orange", "blue", "green"][Math.floor(Math.random() * 4)],
    });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <div className="modal-header"><div><span className="modal-icon"><Icon name={product ? "edit" : "plus"} size={19} /></span><h2 id="product-modal-title">{product ? "Edit product" : "Add a product"}</h2><p>{product ? "Update your product details below." : "Add a new item to your inventory."}</p></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></div>
        <form className="modal-form" onSubmit={submit}>
          <label className="field-label">Product name<input name="productName" defaultValue={product?.productName || ""} placeholder="e.g. Studio Headphones" required maxLength={100} autoFocus /></label>
          <label className="field-label">Category<select name="category" defaultValue={product?.category || "electronics"}>{categories.slice(1).map((category) => <option key={category} value={category}>{category[0].toUpperCase() + category.slice(1)}</option>)}</select></label>
          <div className="form-two-col">
            <label className="field-label">Unit price<input name="price" type="number" min="0" step="0.01" defaultValue={product?.price ?? ""} placeholder="0.00" required /></label>
            <label className="field-label">Quantity in stock<input name="quantity" type="number" min="0" step="1" defaultValue={product?.quantity ?? ""} placeholder="0" required /></label>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="modal-actions"><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary">{product ? "Save changes" : "Add product"}</button></div>
        </form>
      </section>
    </div>
  );
}

function Products({ products, setProducts, user, loading, loadError }) {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState("All categories");
  const [stockFilter, setStockFilter] = useState("All products");
  const [modalProduct, setModalProduct] = useState(undefined);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  const filteredProducts = useMemo(() => products.filter((product) => {
    const searchMatch = `${product.productName} ${product.sku} ${product.category}`.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = category === "All categories" || product.category === category;
    const stockMatch = stockFilter === "All products" || (stockFilter === "Low stock" ? product.quantity > 0 && product.quantity <= 10 : product.quantity === 0);
    return searchMatch && categoryMatch && stockMatch;
  }), [category, products, search, stockFilter]);

  async function saveProduct(product) {
    setError("");
    const productId = modalProduct?._id || modalProduct?.id;
    try {
      const result = await apiRequest(
        productId ? `/api/products/${productId}` : "/api/products",
        {
          method: productId ? "PUT" : "POST",
          token: user.token,
          body: JSON.stringify(product),
        },
      );
      setProducts((current) => productId
        ? current.map((item) => (item._id || item.id) === productId ? result.data : item)
        : [result.data, ...current]);
      setModalOpen(false);
      setModalProduct(undefined);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function removeProduct(product) {
    setError("");
    try {
      await apiRequest(`/api/products/${product._id || product.id}`, {
        method: "DELETE",
        token: user.token,
      });
      setProducts((current) => current.filter((item) => (item._id || item.id) !== (product._id || product.id)));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function exportProducts() {
    const rows = [["Product", "SKU", "Category", "Price", "Quantity"], ...filteredProducts.map((item) => [item.productName, item.sku, item.category, item.price, item.quantity])];
    const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "stockroom-products.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const totalUnits = products.reduce((sum, product) => sum + product.quantity, 0);
  const lowStockCount = products.filter((product) => product.quantity > 0 && product.quantity <= 10).length;

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div><div className="page-kicker"><span className="kicker-line" /> YOUR CATALOG</div><h1>Products<span className="heading-period">.</span></h1><p className="page-subtitle">Everything you sell, all in one place.</p></div>
        <div className="welcome-actions"><button type="button" className="button button-secondary" onClick={exportProducts}><Icon name="download" size={17} /> Export</button><button type="button" className="button button-primary" onClick={() => { setModalProduct(undefined); setModalOpen(true); }}><Icon name="plus" size={18} /> Add product</button></div>
      </div>

      <section className="product-summary">
        <div><span className="summary-icon summary-violet"><Icon name="box" size={19} /></span><span><small>Total products</small><strong>{products.length}</strong></span></div>
        <div><span className="summary-icon summary-green"><Icon name="check" size={19} /></span><span><small>Units in stock</small><strong>{totalUnits.toLocaleString()}</strong></span></div>
        <div><span className="summary-icon summary-orange"><Icon name="alert" size={19} /></span><span><small>Low stock items</small><strong>{lowStockCount}</strong></span></div>
        <div><span className="summary-icon summary-blue"><span>$</span></span><span><small>Total inventory value</small><strong>{money(products.reduce((sum, item) => sum + item.price * item.quantity, 0))}</strong></span></div>
      </section>

      <section className="panel product-table-panel">
        <div className="panel-heading product-panel-heading"><div><h2>All products <span className="heading-count">{products.length}</span></h2><p>Manage your products and stock levels.</p></div></div>
        {(error || loadError) && <div className="form-error" role="alert">{error || loadError}</div>}
        <div className="product-toolbar">
          <label className="table-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." aria-label="Search products" /><kbd>⌘ F</kbd></label>
          <div className="toolbar-filters">
            <label className="select-wrap"><Icon name="filter" size={16} /><select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">{categories.map((option) => <option key={option} value={option}>{option === "All categories" ? option : option[0].toUpperCase() + option.slice(1)}</option>)}</select><Icon name="chevronDown" size={14} /></label>
            <label className="select-wrap stock-select"><select value={stockFilter} onChange={(event) => setStockFilter(event.target.value)} aria-label="Filter by stock status"><option>All products</option><option>Low stock</option><option>Out of stock</option></select><Icon name="chevronDown" size={14} /></label>
          </div>
        </div>
        <div className="table-scroll">
          <table className="data-table products-table">
            <thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>PRICE</th><th>IN STOCK</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
            <tbody>{filteredProducts.map((product) => (
              <tr key={product._id || product.id}>
                <td><span className="product-name-cell"><i className={`product-thumb thumb-${product.color || "violet"}`}><Icon name="box" size={19} /></i><strong>{product.productName}</strong></span></td>
                <td className="sku-cell">{product.sku}</td>
                <td><span className="category-tag">{product.category}</span></td>
                <td className="amount-cell">{money(product.price)}</td>
                <td className="quantity-cell">{product.quantity} <span>units</span></td>
                <td><span className={`status-pill ${product.quantity === 0 ? "status-out" : product.quantity <= 10 ? "status-low" : "status-instock"}`}><i />{product.quantity === 0 ? "Out of stock" : product.quantity <= 10 ? "Low stock" : "In stock"}</span></td>
                <td><div className="row-actions"><button className="icon-button table-action" type="button" aria-label={`Edit ${product.productName}`} onClick={() => { setModalProduct(product); setModalOpen(true); }}><Icon name="edit" size={16} /></button><button className="icon-button table-action remove-action" type="button" aria-label={`Remove ${product.productName}`} onClick={() => removeProduct(product)}><Icon name="close" size={17} /></button></div></td>
              </tr>
            ))}</tbody>
          </table>
          {loading && <div className="empty-state"><strong>Loading products...</strong></div>}
          {!loading && filteredProducts.length === 0 && <div className="empty-state"><span className="empty-icon"><Icon name="search" size={21} /></span><strong>No products found</strong><p>Try changing your search or filters.</p></div>}
        </div>
        <div className="table-pagination"><span>Showing <strong>{filteredProducts.length ? 1 : 0}–{filteredProducts.length}</strong> of <strong>{filteredProducts.length}</strong> products</span><div><button type="button" className="button button-secondary button-small" disabled>Previous</button><button type="button" className="button button-secondary button-small" disabled>Next</button></div></div>
      </section>
      <footer className="page-footer"><span>© 2025 Stockroom, Inc.</span><span>Made for people who make things happen.</span></footer>
      {modalOpen && <ProductModal product={modalProduct} onClose={() => { setModalOpen(false); setModalProduct(undefined); }} onSave={saveProduct} />}
    </div>
  );
}

export default Products;
