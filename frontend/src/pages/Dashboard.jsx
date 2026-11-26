import { Link } from "react-router-dom";
import Icon from "../component/Icon";

const recentOrders = [
  { id: "ORD-2048", customer: "Olivia Rhye", initials: "OR", color: "lavender", date: "Today, 10:42 AM", amount: 248.0, status: "Processing" },
  { id: "ORD-2047", customer: "Phoenix Baker", initials: "PB", color: "peach", date: "Today, 09:18 AM", amount: 86.5, status: "Shipped" },
  { id: "ORD-2046", customer: "Lana Steiner", initials: "LS", color: "mint", date: "Yesterday", amount: 129.99, status: "Delivered" },
  { id: "ORD-2045", customer: "Demi Wilkinson", initials: "DW", color: "blue", date: "Yesterday", amount: 54.0, status: "Processing" },
];

const chartBars = [
  { day: "Mon", value: 42, previous: 32 }, { day: "Tue", value: 58, previous: 39 },
  { day: "Wed", value: 47, previous: 42 }, { day: "Thu", value: 72, previous: 51 },
  { day: "Fri", value: 61, previous: 43 }, { day: "Sat", value: 87, previous: 66 },
  { day: "Sun", value: 67, previous: 47 },
];

const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function Dashboard({ products, user }) {
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const lowStock = products.filter((product) => product.quantity <= 10);
  const firstName = user.name?.trim().split(/\s+/)[0] || "there";

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div>
          <div className="page-kicker"><span className="kicker-line" /> TUESDAY, MAY 21, 2025</div>
          <h1>Good morning, {firstName}<span className="heading-period">.</span></h1>
          <p className="page-subtitle">Here&apos;s what&apos;s happening with your store today.</p>
        </div>
        <div className="welcome-actions">
          <button type="button" className="button button-secondary"><Icon name="calendar" size={17} /> Last 7 days <Icon name="chevronDown" size={15} /></button>
          <Link to="/products" className="button button-primary"><Icon name="plus" size={18} /> Add product</Link>
        </div>
      </div>

      <section className="stat-grid" aria-label="Store overview">
        <article className="stat-card">
          <div className="stat-top"><span>Total revenue</span><span className="stat-icon revenue-icon"><Icon name="chart" size={18} /></span></div>
          <div className="stat-value">$24,680<span className="stat-cents">.50</span></div>
          <div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 12.8%</span><span>vs. last week</span><span className="stat-spark spark-purple"><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Orders</span><span className="stat-icon orders-icon"><Icon name="cart" size={18} /></span></div>
          <div className="stat-value">1,284</div>
          <div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 8.2%</span><span>vs. last week</span><span className="stat-spark spark-orange"><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Products in stock</span><span className="stat-icon stock-icon"><Icon name="box" size={18} /></span></div>
          <div className="stat-value">{products.reduce((sum, product) => sum + product.quantity, 0).toLocaleString()}</div>
          <div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 4.6%</span><span>vs. last week</span><span className="stat-spark spark-green"><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>Inventory value</span><span className="stat-icon value-icon"><span>$</span></span></div>
          <div className="stat-value">{money(inventoryValue)}</div>
          <div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 6.4%</span><span>vs. last week</span><span className="stat-spark spark-blue"><i /><i /><i /><i /><i /><i /><i /><i /><i /></span></div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel sales-panel">
          <div className="panel-heading">
            <div><h2>Sales overview</h2><p>Keep an eye on how your store is doing.</p></div>
            <button type="button" className="button button-quiet">This week <Icon name="chevronDown" size={15} /></button>
          </div>
          <div className="sales-summary"><strong>$8,492.00</strong><span className="trend-positive"><Icon name="arrowUp" size={14} /> 12.8%</span><small>vs. previous week</small></div>
          <div className="chart-area">
            <div className="chart-y-labels"><span>$4k</span><span>$3k</span><span>$2k</span><span>$1k</span><span>$0</span></div>
            <div className="bar-chart">
              <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
              {chartBars.map((bar) => (
                <div className="chart-column" key={bar.day} title={`${bar.day}: $${bar.value * 50}`}>
                  <div className="bar-pair"><i className="bar-previous" style={{ height: `${bar.previous}%` }} /><i className="bar-current" style={{ height: `${bar.value}%` }} /></div>
                  <span>{bar.day}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-legend"><span><i className="legend-current" /> This week</span><span><i className="legend-previous" /> Last week</span></div>
        </article>

        <article className="panel inventory-panel">
          <div className="panel-heading">
            <div><h2>Inventory health</h2><p>A quick look at your stock levels.</p></div>
            <Link to="/products" className="text-link">View all <Icon name="arrowRight" size={15} /></Link>
          </div>
          <div className="inventory-health">
            <div className="health-ring" style={{ "--ring-progress": `${Math.max(8, 100 - lowStock.length * 12)}%` }}>
              <div><strong>{products.length ? Math.round((products.length - lowStock.length) / products.length * 100) : 0}%</strong><span>healthy</span></div>
            </div>
            <div className="health-legend">
              <div><i className="dot-in-stock" /><span>In stock</span><strong>{products.length - lowStock.length}</strong></div>
              <div><i className="dot-low-stock" /><span>Low stock</span><strong>{lowStock.length}</strong></div>
              <div><i className="dot-out-stock" /><span>Out of stock</span><strong>{products.filter((product) => product.quantity === 0).length}</strong></div>
            </div>
          </div>
          <div className="low-stock-callout">
            <span className="callout-alert"><Icon name="alert" size={17} /></span>
            <span><strong>{lowStock.length} items need attention</strong><small>Restock now to avoid running out.</small></span>
            <Link to="/products" aria-label="Review low stock items"><Icon name="arrowRight" size={17} /></Link>
          </div>
        </article>
      </section>

      <section className="panel recent-orders-panel">
        <div className="panel-heading">
          <div><h2>Recent orders <span className="heading-count">12</span></h2><p>Your latest customer activity at a glance.</p></div>
          <Link to="/orders" className="button button-secondary button-small">All orders <Icon name="arrowRight" size={15} /></Link>
        </div>
        <div className="table-scroll">
          <table className="data-table orders-table">
            <thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
            <tbody>{recentOrders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td><span className="customer-cell"><i className={`customer-avatar avatar-${order.color}`}>{order.initials}</i>{order.customer}</span></td>
                <td className="muted-cell">{order.date}</td>
                <td className="amount-cell">{money(order.amount)}</td>
                <td><span className={`status-pill status-${order.status.toLowerCase()}`}><i />{order.status}</span></td>
                <td><button className="icon-button table-action" type="button" aria-label={`More options for ${order.id}`}><Icon name="more" size={18} /></button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <footer className="page-footer"><span>© 2025 Stockroom, Inc.</span><span>Made for people who make things happen.</span></footer>
    </div>
  );
}

export default Dashboard;
