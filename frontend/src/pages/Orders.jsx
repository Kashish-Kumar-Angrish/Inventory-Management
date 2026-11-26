import { useMemo, useState } from "react";
import Icon from "../component/Icon";

const initialOrders = [
  { id: "ORD-2048", customer: "Olivia Rhye", initials: "OR", color: "lavender", date: "May 21, 2025", items: 3, amount: 248, status: "Processing" },
  { id: "ORD-2047", customer: "Phoenix Baker", initials: "PB", color: "peach", date: "May 21, 2025", items: 1, amount: 86.5, status: "Shipped" },
  { id: "ORD-2046", customer: "Lana Steiner", initials: "LS", color: "mint", date: "May 20, 2025", items: 2, amount: 129.99, status: "Delivered" },
  { id: "ORD-2045", customer: "Demi Wilkinson", initials: "DW", color: "blue", date: "May 20, 2025", items: 1, amount: 54, status: "Processing" },
  { id: "ORD-2044", customer: "Candice Wu", initials: "CW", color: "rose", date: "May 19, 2025", items: 4, amount: 314.25, status: "Delivered" },
  { id: "ORD-2043", customer: "Natali Craig", initials: "NC", color: "yellow", date: "May 19, 2025", items: 2, amount: 98, status: "Cancelled" },
  { id: "ORD-2042", customer: "Drew Cano", initials: "DC", color: "mint", date: "May 18, 2025", items: 3, amount: 176, status: "Shipped" },
];
const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All orders");
  const filteredOrders = useMemo(() => orders.filter((order) => {
    const matchesSearch = `${order.id} ${order.customer}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (statusFilter === "All orders" || order.status === statusFilter);
  }), [orders, search, statusFilter]);
  const processingCount = orders.filter((order) => order.status === "Processing").length;

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div><div className="page-kicker"><span className="kicker-line" /> CUSTOMER ACTIVITY</div><h1>Orders<span className="heading-period">.</span></h1><p className="page-subtitle">A little order goes a long way. Here&apos;s the latest.</p></div>
        <div className="welcome-actions"><button type="button" className="button button-secondary"><Icon name="download" size={17} /> Export orders</button><button type="button" className="button button-primary"><Icon name="plus" size={18} /> Create order</button></div>
      </div>
      <section className="order-summary">
        <div><span className="order-summary-mark order-mark-violet"><Icon name="cart" size={19} /></span><span><small>All orders</small><strong>{orders.length.toLocaleString()}</strong></span></div>
        <div><span className="order-summary-mark order-mark-orange"><Icon name="alert" size={19} /></span><span><small>Processing</small><strong>{processingCount}</strong></span></div>
        <div><span className="order-summary-mark order-mark-blue"><Icon name="arrowRight" size={19} /></span><span><small>Shipped</small><strong>{orders.filter((order) => order.status === "Shipped").length}</strong></span></div>
        <div><span className="order-summary-mark order-mark-green"><Icon name="check" size={19} /></span><span><small>Delivered</small><strong>{orders.filter((order) => order.status === "Delivered").length}</strong></span></div>
      </section>
      <section className="panel product-table-panel">
        <div className="panel-heading"><div><h2>All orders <span className="heading-count">{filteredOrders.length}</span></h2><p>Track and manage your customer orders.</p></div></div>
        <div className="product-toolbar">
          <label className="table-search"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by order or customer..." aria-label="Search orders" /></label>
          <label className="select-wrap"><Icon name="filter" size={16} /><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by order status"><option>All orders</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select><Icon name="chevronDown" size={14} /></label>
        </div>
        <div className="table-scroll">
          <table className="data-table orders-table full-orders-table">
            <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>ITEMS</th><th>AMOUNT</th><th>STATUS</th><th aria-label="Update status" /></tr></thead>
            <tbody>{filteredOrders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td><span className="customer-cell"><i className={`customer-avatar avatar-${order.color}`}>{order.initials}</i>{order.customer}</span></td>
                <td className="muted-cell">{order.date}</td><td className="muted-cell">{order.items} items</td><td className="amount-cell">{money(order.amount)}</td>
                <td><span className={`status-pill status-${order.status.toLowerCase()}`}><i />{order.status}</span></td>
                <td><select className="order-status-select" aria-label={`Update status for ${order.id}`} value={order.status} onChange={(event) => setOrders((current) => current.map((item) => item.id === order.id ? { ...item, status: event.target.value } : item))}><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></td>
              </tr>
            ))}</tbody>
          </table>
          {filteredOrders.length === 0 && <div className="empty-state"><span className="empty-icon"><Icon name="search" size={21} /></span><strong>No orders found</strong><p>Try changing your search or filters.</p></div>}
        </div>
        <div className="table-pagination"><span>Showing <strong>{filteredOrders.length ? 1 : 0}–{filteredOrders.length}</strong> of <strong>{filteredOrders.length}</strong> orders</span><div><button type="button" className="button button-secondary button-small" disabled>Previous</button><button type="button" className="button button-secondary button-small" disabled>Next</button></div></div>
      </section>
      <footer className="page-footer"><span>© 2025 Stockroom, Inc.</span><span>Made for people who make things happen.</span></footer>
    </div>
  );
}

export default Orders;
