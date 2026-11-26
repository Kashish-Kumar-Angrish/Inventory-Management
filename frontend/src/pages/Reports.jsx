import { Link } from "react-router-dom";
import Icon from "../component/Icon";

const categories = [
  { name: "Electronics", value: 42, amount: "$12,840", color: "cat-purple" },
  { name: "Clothing", value: 28, amount: "$8,420", color: "cat-orange" },
  { name: "Grocery", value: 18, amount: "$5,160", color: "cat-green" },
  { name: "Stationery", value: 12, amount: "$3,280", color: "cat-blue" },
];
const weeks = [
  { label: "Week 1", sales: 54, orders: 41 }, { label: "Week 2", sales: 74, orders: 52 },
  { label: "Week 3", sales: 62, orders: 48 }, { label: "Week 4", sales: 92, orders: 68 },
];
const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function Reports({ products }) {
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const categoryCount = products.reduce((count, item) => ({ ...count, [item.category]: (count[item.category] || 0) + 1 }), {});

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div><div className="page-kicker"><span className="kicker-line" /> THE BIG PICTURE</div><h1>Reports<span className="heading-period">.</span></h1><p className="page-subtitle">A clearer view of where your business is headed.</p></div>
        <div className="welcome-actions"><button type="button" className="button button-secondary"><Icon name="calendar" size={17} /> This month <Icon name="chevronDown" size={15} /></button><button type="button" className="button button-primary"><Icon name="download" size={17} /> Download report</button></div>
      </div>
      <section className="stat-grid report-stat-grid">
        <article className="stat-card"><div className="stat-top"><span>Gross sales</span><span className="stat-icon revenue-icon"><Icon name="chart" size={18} /></span></div><div className="stat-value">$32,480</div><div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 14.2%</span><span>vs. last month</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Orders fulfilled</span><span className="stat-icon orders-icon"><Icon name="cart" size={18} /></span></div><div className="stat-value">486</div><div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 8.6%</span><span>vs. last month</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Average order value</span><span className="stat-icon stock-icon"><span>$</span></span></div><div className="stat-value">$66.83</div><div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 3.1%</span><span>vs. last month</span></div></article>
        <article className="stat-card"><div className="stat-top"><span>Inventory value</span><span className="stat-icon value-icon"><span>$</span></span></div><div className="stat-value">{money(inventoryValue)}</div><div className="stat-bottom"><span className="trend-positive"><Icon name="arrowUp" size={14} /> 6.4%</span><span>vs. last month</span></div></article>
      </section>
      <section className="dashboard-grid reports-grid">
        <article className="panel report-chart-panel">
          <div className="panel-heading"><div><h2>Sales performance</h2><p>Revenue and order volume over the month.</p></div><button className="button button-quiet" type="button">Monthly <Icon name="chevronDown" size={15} /></button></div>
          <div className="report-total"><strong>$32,480</strong><span className="trend-positive"><Icon name="arrowUp" size={14} /> 14.2%</span></div>
          <div className="report-bars">{weeks.map((week) => <div className="report-bar-group" key={week.label}><div className="report-bar-pair"><i className="report-orders-bar" style={{ height: `${week.orders}%` }} /><i className="report-sales-bar" style={{ height: `${week.sales}%` }} /></div><span>{week.label}</span></div>)}</div>
          <div className="chart-legend"><span><i className="legend-current" /> Sales</span><span><i className="legend-previous" /> Orders</span></div>
        </article>
        <article className="panel category-panel">
          <div className="panel-heading"><div><h2>Product categories</h2><p>Catalog mix by category.</p></div><Link to="/products" className="text-link">Catalog <Icon name="arrowRight" size={15} /></Link></div>
          <div className="category-total"><strong>{products.length}</strong><span>total products</span></div>
          <div className="category-progress">{categories.map((category) => <i key={category.name} className={category.color} style={{ width: `${categoryCount[category.name.toLowerCase()] ? Math.max(category.value, 8) : 0}%` }} />)}</div>
          <div className="category-list">{categories.map((category) => <div key={category.name}><span><i className={category.color} />{category.name}</span><strong>{categoryCount[category.name.toLowerCase()] || 0}<small> products</small></strong></div>)}</div>
        </article>
      </section>
      <section className="panel report-note"><span className="report-note-icon"><Icon name="sparkles" size={19} /></span><span><strong>Small steps make a big difference.</strong><p>Restocking your low inventory items can help keep your bestsellers moving. You have {products.filter((product) => product.quantity <= 10).length} products that may need attention.</p></span><Link to="/products" className="button button-secondary button-small">Review stock <Icon name="arrowRight" size={14} /></Link></section>
      <footer className="page-footer"><span>© 2025 Stockroom, Inc.</span><span>Made for people who make things happen.</span></footer>
    </div>
  );
}

export default Reports;
