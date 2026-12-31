
import React, { useState, useEffect } from "react";
import Plot from "react-plotly.js";
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

import {
  LayoutDashboard,
  ChartNoAxesCombined,
  ShoppingCart,
  Users,
   Database,
  WandSparkles,
  BrainCircuit,
  FileText,
  Settings,
  Bell,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  TrendingUp,
  Wallet,
  Package,
  CalendarDays,
  Download,
  MoreHorizontal,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Sales Analytics", icon: ChartNoAxesCombined },
  { name: "Orders", icon: ShoppingCart },
  { name: "Customers", icon: Users },
  { name: "Data Management", icon: Database },
  { name: "Data Cleaning", icon: WandSparkles },
  { name: "Predictive Analytics", icon: BrainCircuit },
  { name: "Reports", icon: FileText },
];

const stats = [
  {
    title: "Total Revenue",
    value: "$84,254",
    change: "+12.8%",
    positive: true,
    icon: DollarSign,
    color: "bg-blue-500/15 text-blue-400",
  },
  {
    title: "Net Profit",
    value: "$32,480",
    change: "+8.4%",
    positive: true,
    icon: TrendingUp,
    color: "bg-emerald-500/15 text-emerald-400",
  },
  {
    title: "Total Expenses",
    value: "$18,650",
    change: "-4.2%",
    positive: true,
    icon: Wallet,
    color: "bg-violet-500/15 text-violet-400",
  },
  {
    title: "Total Orders",
    value: "2,845",
    change: "+15.3%",
    positive: true,
    icon: Package,
    color: "bg-amber-500/15 text-amber-400",
  },
];

const transactions = [
  { id: "#TRX-2041", customer: "Olivia Martin", product: "Premium Package", amount: "$1,250", status: "Completed" },
  { id: "#TRX-2042", customer: "James Wilson", product: "Business Plan", amount: "$890", status: "Pending" },
  { id: "#TRX-2043", customer: "Sophia Chen", product: "Enterprise Plan", amount: "$2,400", status: "Completed" },
  { id: "#TRX-2044", customer: "William Brown", product: "Basic Package", amount: "$450", status: "Cancelled" },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="fixed left-0 top-0 z-20 flex h-screen w-64 flex-col overflow-y-auto border-r border-slate-800 bg-[#101827] px-5 py-7">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
          <ChartNoAxesCombined size={25} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wide">InsightIQ</h1>
          <p className="text-xs text-slate-400">Intelligence Platform</p>
        </div>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
  key={item.name}
  onClick={() => setActivePage(item.name)}
  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
    activePage === item.name
      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
      : "text-slate-400 hover:bg-slate-800 hover:text-white"
  }`}
>
  <Icon size={19} />
  {item.name}
</button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-slate-700 bg-slate-800/60 p-4">
        <BrainCircuit className="mb-3 text-blue-400" size={25} />
        <h3 className="text-sm font-semibold">AI Business Insights</h3>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Discover meaningful patterns in your business data.
        </p>
        <button
  onClick={() => setActivePage("Predictive Analytics")}
  className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-xs font-semibold hover:bg-blue-500"
>
  Explore Insights
</button>
      </div>

      <button
  onClick={() => setActivePage("Settings")}
  className="mt-5 flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white"
>
  <Settings size={19} />
  Settings
</button>
    </aside>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5 transition hover:-translate-y-1 hover:border-slate-600">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{stat.title}</p>
        <div className={`rounded-xl p-3 ${stat.color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="mt-5 text-2xl font-bold tracking-tight">
        {stat.value}
      </h2>

      <div className="mt-3 text-xs text-slate-400">
  {stat.change}
  </div>
    </div>
  );
}


function RevenueChart({ analytics, currency }) {
  const monthlySales = analytics?.monthly_sales || [];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Revenue Overview</h3>
          <p className="mt-1 text-xs text-slate-400">
            Monthly revenue performance
          </p>
        </div>

        <span className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300">
          Monthly Sales
        </span>
      </div>

      {monthlySales.length > 0 ? (
        <Plot
          data={[
            {
              x: monthlySales.map((item) => item.month),
              y: monthlySales.map((item) => item.sales),
              type: "scatter",
              mode: "lines+markers",
              fill: "tozeroy",
              line: { color: "#3b82f6", width: 3, shape: "spline" },
              fillcolor: "rgba(59,130,246,0.10)",
              marker: { size: 6 },
              hovertemplate: "₹%{y:,.2f}<extra></extra>",
            },
          ]}
          layout={{
            autosize: true,
            height: 290,
            margin: { l: 65, r: 15, t: 15, b: 35 },
            paper_bgcolor: "transparent",
            plot_bgcolor: "transparent",
            font: { color: "#94a3b8", size: 11 },
            xaxis: {
              type: "category",
              tickmode: "linear",
              dtick: 1,
              tickangle: 0,
              gridcolor: "rgba(148,163,184,0.08)",
              zeroline: false,
            },
            yaxis: {
              gridcolor: "rgba(148,163,184,0.12)",
              tickprefix: currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£",
              zeroline: false,
            },
          }}
          config={{ responsive: true, displayModeBar: false }}
          style={{ width: "100%" }}
          useResizeHandler
        />
      ) : (
        <div className="flex h-[290px] items-center justify-center text-sm text-slate-400">
          No monthly sales data available. Upload a dataset with an Order_Date column.
        </div>
      )}
    </div>
  );
}



function SalesChart({ analytics, currency }) {
  const productSales = analytics?.product_sales || [];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5">
      <h3 className="font-semibold">Sales Distribution</h3>
      <p className="mt-1 text-xs text-slate-400">Revenue by product</p>

      {productSales.length > 0 ? (
        <Plot
          data={[
            {
              labels: productSales.map((item) => item.product),
              values: productSales.map((item) => item.sales),
              type: "pie",
              hole: 0.68,
              marker: {
                colors: ["#3b82f6", "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981"],
              },
              textinfo: "none",
              hovertemplate: `%{label}: ${currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£"}%{value:,.2f} (%{percent})<extra></extra>`,
            },
          ]}
          layout={{
            autosize: true,
            height: 260,
            margin: { l: 5, r: 5, t: 10, b: 10 },
            paper_bgcolor: "transparent",
            showlegend: true,
            legend: {
              orientation: "h",
              x: 0.5,
              xanchor: "center",
              y: -0.05,
              font: { color: "#cbd5e1", size: 10 },
            },
            font: { color: "#cbd5e1" },
            annotations: [
              {
                text: "100%<br><span style='font-size:10px'>Sales</span>",
                showarrow: false,
                font: { size: 19, color: "white" },
              },
            ],
          }}
          config={{ responsive: true, displayModeBar: false }}
          style={{ width: "100%" }}
          useResizeHandler
        />
      ) : (
        <div className="flex h-[260px] items-center justify-center text-center text-sm text-slate-400">
          No product sales data available.
        </div>
      )}
    </div>
  );
}



function Transactions({ dataset, currency }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const exportTransactions = () => {
  if (transactions.length === 0) {
    return;
  }

  const headers = [
    "Transaction ID",
    "Customer",
    "Product",
    "Amount",
    "Status",
  ];

  const csvRows = [
    headers.join(","),
    ...transactions.map((item) =>
      [
        item.id,
        item.customer,
        item.product,
        item.amount,
        item.status,
      ]
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ];

  const blob = new Blob([csvRows.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "InsightIQ_Transactions.csv";
  link.click();

  URL.revokeObjectURL(url);
};

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!dataset) {
        setTransactions([]);
        return;
      }

      setLoading(true);

      try {
        const response = await fetch(
          `${API_BASE_URL}/analytics/orders/${dataset}`
        );

        if (!response.ok) {
          throw new Error("Could not load transactions.");
        }

        const result = await response.json();
        setTransactions(result.orders || []);

      } catch (error) {
        console.error(error);
        setTransactions([]);

      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [dataset]);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30]">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
  <div>
    <h3 className="font-semibold">Recent Transactions</h3>
    <p className="mt-1 text-xs text-slate-400">
      Latest business activity
    </p>
  </div>

  <button
    onClick={exportTransactions}
    disabled={transactions.length === 0}
    className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 disabled:cursor-not-allowed disabled:opacity-50"
  >
    <Download size={15} />
    Export
  </button>
</div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead className="border-y border-slate-800 bg-slate-900/40 text-xs text-slate-400">
            <tr>
              <th className="px-5 py-4 font-medium">Transaction ID</th>
              <th className="px-5 py-4 font-medium">Customer</th>
              <th className="px-5 py-4 font-medium">Product</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="px-5 py-8 text-center text-slate-400">
                  Loading transactions...
                </td>
              </tr>
            ) : transactions.length > 0 ? (
              transactions.slice(-10).reverse().map((item) => (
                <tr key={item.id} className="border-b border-slate-800/70 last:border-0">
                  <td className="px-5 py-4 text-slate-300">{item.id}</td>
                  <td className="px-5 py-4 font-medium">{item.customer}</td>
                  <td className="px-5 py-4 text-slate-400">{item.product}</td>
                  <td className="px-5 py-4 font-semibold">
                    {new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: currency,
}).format(item.amount)}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${
                      item.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : item.status === "Pending"
                        ? "bg-amber-500/10 text-amber-400"
                        : item.status === "Not provided"
                        ? "bg-slate-500/10 text-slate-400"
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-5 py-8 text-center text-slate-400">
                  No transaction data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SalesAnalytics({ dataset, currency }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dataset) {
      setAnalytics(null);
      return;
    }

    const fetchAnalytics = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
  `${API_BASE_URL}/analytics/sales/${dataset}`
);

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.detail || "Analytics request failed.");
        }

        setAnalytics(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [dataset]);

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Sales Analytics</h1>
        <p className="mt-2 text-sm text-slate-400">
          Explore sales performance and business growth.
        </p>
      </div>
      {loading && (
  <p className="text-sm text-blue-400">
    Loading sales analytics...
  </p>
)}

{error && (
  <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
    {error}
  </p>
)}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {[
  {
    title: "Total Sales",
    value: analytics
      ? analytics.total_sales.toLocaleString("en-IN", {
          maximumFractionDigits: 2,
        })
      : "—",
  },
  {
    title: "Total Orders",
    value: analytics
      ? analytics.total_orders.toLocaleString("en-IN")
      : "—",
  },
  {
    title: "Average Order Value",
    value: analytics
      ? analytics.average_order_value.toLocaleString("en-IN", {
          maximumFractionDigits: 2,
        })
      : "—",
  },
].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-[#151f30] p-6"
          >
            <p className="text-sm text-slate-400">{item.title}</p>
            <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>
            <p className="mt-3 text-sm text-slate-400">
  Based on uploaded dataset
</p>
          </div>
        ))}

      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {/* Top Product */}
        <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <icon name="package" />
            </div>
            <div>
              <p className="text-sm text-slate-400">
                Top Performing Product
              </p>
              <h2 className="mt-1 text-xl font-bold">
                {analytics?.top_product?.product || "—"}
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-400">
            Revenue generated
          </p>
          <p className="mt-1 text-2xl font-bold text-blue-400">
            {analytics?.top_product
              ? new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
  }).format(analytics.top_product.sales)
              : "—"}
          </p>
        </div>

        {/* Top Region */}
        <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
              <icon name="map-pin" />
            </div>
            <div>
              <p className="text-sm text-slate-400">
                Best Performing Region
              </p>
              <h2 className="mt-1 text-xl font-bold">
                {analytics?.top_region?.region || "—"}
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-400">
            Revenue generated
          </p>
          <p className="mt-1 text-2xl font-bold text-emerald-400">
            {analytics?.top_region
              ? new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: currency,
                }).format(analytics.top_region.sales)
              : "—"}
          </p>
        </div>

      </div>


      <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
        <h2 className="text-lg font-semibold">Monthly Sales Performance</h2>
        <p className="mt-1 text-sm text-slate-400">
          Sales trends throughout the year
        </p>

        {analytics?.monthly_sales?.length > 0 ? (
  <Plot
  data={[
    {
      x: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
      y: Array.from({ length: 12 }, (_, index) => {
        const monthNumber = String(index + 1).padStart(2, "0");

        const match = analytics.monthly_sales.find(
          (item) => item.month.endsWith(`-${monthNumber}`)
        );

        return match ? match.sales : 0;
      }),
      type: "scatter",
      mode: "lines+markers",
      fill: "tozeroy",
      line: {
        color: "#3b82f6",
        width: 3,
        shape: "spline",
      },
      marker: { size: 8 },
      fillcolor: "rgba(59,130,246,0.10)",
     hovertemplate: `%{x}<br>${currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£"}%{y:,.2f}<extra></extra>`,
    },
  ]}
  layout={{
    autosize: true,
    height: 350,
    paper_bgcolor: "transparent",
    plot_bgcolor: "transparent",
    font: { color: "#94a3b8" },
    margin: { l: 60, r: 20, t: 20, b: 40 },
    xaxis: {
      type: "category",
      categoryorder: "array",
      categoryarray: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
      tickmode: "array",
      tickvals: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
    },
    yaxis: {
      gridcolor: "rgba(148,163,184,0.12)",
    tickprefix: currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£",    },
  }}
  config={{ responsive: true, displayModeBar: false }}
  style={{ width: "100%" }}
  useResizeHandler
/>
) : (
  <div className="flex h-[350px] items-center justify-center text-center">
    <p className="max-w-md text-sm text-slate-400">
      Monthly sales analysis is unavailable because your uploaded
      dataset does not contain an Order_Date column.
      Upload a dataset containing Order_Date to view monthly trends.
    </p>
  </div>
)}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Sales by Product */}
        <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
          <h2 className="text-lg font-semibold">Sales by Product</h2>
          <p className="mt-1 text-sm text-slate-400">
            Revenue contribution from each product
          </p>

          {analytics?.product_sales?.length > 0 ? (
            <Plot
              data={[
                {
                  x: analytics.product_sales.map((item) => item.product),
                  y: analytics.product_sales.map((item) => item.sales),
                  type: "bar",
                  marker: { color: "#3b82f6" },
hovertemplate: `%{x}<br>${currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£"}%{y:,.2f}<extra></extra>`,                },
              ]}
              layout={{
                autosize: true,
                height: 350,
                paper_bgcolor: "transparent",
                plot_bgcolor: "transparent",
                font: { color: "#94a3b8" },
                margin: { l: 60, r: 20, t: 20, b: 60 },
                yaxis: {
                  gridcolor: "rgba(148,163,184,0.12)",
                  tickprefix: currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£",
                },
              }}
              config={{ responsive: true, displayModeBar: false }}
              style={{ width: "100%" }}
              useResizeHandler
            />
          ) : (
            <p className="py-20 text-center text-sm text-slate-400">
              Product data is unavailable.
            </p>
          )}
        </div>

        {/* Sales by Region */}
        <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
          <h2 className="text-lg font-semibold">Sales by Region</h2>
          <p className="mt-1 text-sm text-slate-400">
            Revenue distribution across regions
          </p>

          {analytics?.region_sales?.length > 0 ? (
            <Plot
              data={[
                {
                  labels: analytics.region_sales.map((item) => item.region),
                  values: analytics.region_sales.map((item) => item.sales),
                  type: "pie",
                  hole: 0.45,
                  textinfo: "label+percent",
hovertemplate: `%{label}<br>${currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£"}%{value:,.2f}<extra></extra>`,                },
              ]}
              layout={{
                autosize: true,
                height: 350,
                paper_bgcolor: "transparent",
                plot_bgcolor: "transparent",
                font: { color: "#94a3b8" },
                margin: { l: 20, r: 20, t: 20, b: 20 },
                showlegend: true,
                legend: { orientation: "h" },
              }}
              config={{ responsive: true, displayModeBar: false }}
              style={{ width: "100%" }}
              useResizeHandler
            />
          ) : (
            <p className="py-20 text-center text-sm text-slate-400">
              Regional data is unavailable.
            </p>
          )}
        </div>

      </div>

      </div>

    </div>
  );
}


function OrdersPage({ dataset, currency }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const exportOrders = () => {
  if (orders.length === 0) {
    return;
  }

  const headers = [
    "Order ID",
    "Customer",
    "Product",
    "Amount",
    "Status",
  ];

  const rows = [
    headers.join(","),
    ...orders.map((order) =>
      [
        order.id,
        order.customer,
        order.product,
        order.amount,
        order.status,
      ]
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ];

  const blob = new Blob([rows.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "InsightIQ_Orders.csv";
  link.click();

  URL.revokeObjectURL(url);
};

  useEffect(() => {
    if (!dataset) {
      setOrders([]);
      return;
    }

    const fetchOrders = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/analytics/orders/${dataset}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.detail || "Failed to load orders.");
        }

        setOrders(result.orders);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [dataset]);

  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer} ${order.product} ${order.status}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const completedOrders = orders.filter(
    (order) => order.status.toLowerCase() === "completed"
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status.toLowerCase() === "pending"
  ).length;

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Orders Management</h1>
        <p className="mt-2 text-sm text-slate-400">
          Monitor and manage all business orders.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        {[
          { title: "Total Orders", value: orders.length },
          { title: "Completed Orders", value: completedOrders },
          { title: "Pending Orders", value: pendingOrders },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-[#151f30] p-6"
          >
            <p className="text-sm text-slate-400">{item.title}</p>
            <h2 className="mt-4 text-3xl font-bold">{item.value}</h2>
          </div>
        ))}

      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30]">

        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-lg font-semibold">All Orders</h2>
            <p className="mt-1 text-xs text-slate-400">
              Review orders from your uploaded dataset.
            </p>
          </div>
          <button
  onClick={exportOrders}
  disabled={orders.length === 0}
  className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500 disabled:opacity-50"
>
  <Download size={15} className="mr-2 inline" />
  Export Orders
</button>

          <input
            type="text"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {loading && (
          <p className="p-8 text-center text-slate-400">
            Loading orders...
          </p>
        )}

        {error && (
          <p className="p-8 text-center text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && !dataset && (
          <p className="p-8 text-center text-slate-400">
            Upload a dataset in Data Management to view orders.
          </p>
        )}

        {!loading && !error && dataset && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">

              <thead className="border-y border-slate-800 bg-slate-900/40 text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-800/70 last:border-0"
                  >
                    <td className="px-5 py-4 text-slate-300">
                      {order.id}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {order.customer}
                    </td>

                    <td className="px-5 py-4 text-slate-400">
                      {order.product}
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      {new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: currency,
}).format(Number(order.amount))}
                    </td>

                    <td className="px-5 py-4 text-slate-400">
                      {order.status}
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-8 text-center text-slate-400"
                    >
                      No matching orders found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}


function CustomersPage({ dataset }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dataset) {
      setAnalytics(null);
      return;
    }

    const fetchCustomers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/analytics/customers/${dataset}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.detail || "Failed to load customer analytics."
          );
        }

        setAnalytics(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [dataset]);

  const customers = analytics?.customers || [];
  const exportCustomers = () => {
  if (customers.length === 0) {
    return;
  }

  const headers = ["Customer", "Orders", "Total Spent", "Customer Type"];

  const rows = [
    headers.join(","),
    ...customers.map((customer) =>
      [
        customer.name,
        customer.orders,
        customer.spent,
        customer.type,
      ]
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    ),
  ];

  const blob = new Blob([rows.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "InsightIQ_Customers.csv";
  link.click();

  URL.revokeObjectURL(url);
};

  const totalCustomers = analytics?.total_customers || 0;
  const newCustomers = analytics?.new_customers || 0;
  const returningCustomers = analytics?.returning_customers || 0;

  const returningPercent = totalCustomers
    ? (returningCustomers / totalCustomers) * 100
    : 0;

  const newPercent = totalCustomers
    ? (newCustomers / totalCustomers) * 100
    : 0;

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Customer Analytics</h1>
        <p className="mt-2 text-sm text-slate-400">
          Understand customer behaviour, loyalty and growth.
        </p>
      </div>

      {loading && (
        <p className="text-slate-400">Loading customer analytics...</p>
      )}

      {error && (
        <p className="text-red-400">{error}</p>
      )}

      {!loading && !error && !dataset && (
        <p className="text-slate-400">
          Upload a dataset in Data Management to view customer analytics.
        </p>
      )}

      {!loading && !error && dataset && analytics && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

            {[
              { title: "Total Customers", value: totalCustomers },
              { title: "New Customers", value: newCustomers },
              { title: "Returning Customers", value: returningCustomers },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-[#151f30] p-6"
              >
                <p className="text-sm text-slate-400">{item.title}</p>
                <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>
              </div>
            ))}

          </div>

          {!analytics.has_customer_data ? (
            <div className="rounded-2xl border border-amber-500/20 bg-[#151f30] p-6">
              <h2 className="text-lg font-semibold text-amber-400">
                Customer information unavailable
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Your uploaded dataset does not contain a Customer column.
                Upload a dataset with customer information to generate
                customer analytics.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
                  <h2 className="text-lg font-semibold">
                    Customer Segmentation
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Distribution based on order frequency
                  </p>

                  <div className="mt-6 space-y-6">

                    {[
                      {
                        name: "Returning Customers",
                        percent: returningPercent,
                        color: "bg-blue-500",
                      },
                      {
                        name: "New Customers",
                        percent: newPercent,
                        color: "bg-violet-500",
                      },
                    ].map((item) => (
                      <div key={item.name}>
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="text-slate-300">
                            {item.name}
                          </span>
                          <span className="text-slate-400">
                            {item.percent.toFixed(1)}%
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-full rounded-full ${item.color}`}
                            style={{ width: `${item.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
                  <h2 className="text-lg font-semibold">
                    Customer Insights
                  </h2>

                  <div className="mt-6 space-y-4">

                    <div className="rounded-xl bg-slate-900/70 p-4">
                      <p className="text-sm font-semibold text-blue-400">
                        Customer Loyalty
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        {returningCustomers} returning customers
                        identified from repeat orders.
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-900/70 p-4">
                      <p className="text-sm font-semibold text-violet-400">
                        Customer Acquisition
                      </p>
                      <p className="mt-2 text-sm text-slate-300">
                        {newCustomers} customers have placed one order.
                      </p>
                    </div>

                  </div>
                </div>

              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30]">

                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
  <div>
    <h2 className="text-lg font-semibold">Top Customers</h2>
    <p className="mt-1 text-sm text-slate-400">
      Customers ranked by total spending
    </p>
  </div>

  <button
    onClick={exportCustomers}
    disabled={customers.length === 0}
    className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500 disabled:opacity-50"
  >
    <Download size={15} className="mr-2 inline" />
    Export Customers
  </button>
</div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">

                    <thead className="border-y border-slate-800 bg-slate-900/40 text-xs text-slate-400">
                      <tr>
                        <th className="px-5 py-4">Customer</th>
                        <th className="px-5 py-4">Orders</th>
                        <th className="px-5 py-4">Total Spent</th>
                        <th className="px-5 py-4">Customer Type</th>
                      </tr>
                    </thead>

                    <tbody>
                      {customers.map((customer) => (
                        <tr
                          key={customer.name}
                          className="border-b border-slate-800/70 last:border-0"
                        >
                          <td className="px-5 py-4 font-medium">
                            {customer.name}
                          </td>

                          <td className="px-5 py-4">
                            {customer.orders}
                          </td>
                          <td className="px-5 py-4 font-semibold">
  {new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
  }).format(customer.spent)}
</td>

                          <td className="px-5 py-4">
                            <span className={`rounded-full px-3 py-1 text-xs ${
                              customer.type === "Returning"
                                ? "bg-blue-500/10 text-blue-400"
                                : "bg-violet-500/10 text-violet-400"
                            }`}>
                              {customer.type}
                            </span>
                          </td>
                        </tr>
                      ))}

                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}

    </div>
  );
}
function SettingsPage({ currency, setCurrency }) {
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  function saveSettings() {
    localStorage.setItem(
      "insightiq_settings",
      JSON.stringify({ currency, dateFormat, notifications })
    );
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-2 text-sm text-slate-400">
          Customize your InsightIQ experience.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6 space-y-6">
        <h2 className="text-lg font-semibold">General Preferences</h2>

        <div>
          <label className="mb-2 block text-sm text-slate-400">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value);
              setSaved(false);
            }}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white"
          >
            <option value="INR">Indian Rupee (₹)</option>
            <option value="USD">US Dollar ($)</option>
            <option value="EUR">Euro (€)</option>
            <option value="GBP">British Pound (£)</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-400">
            Date Format
          </label>
          <select
            value={dateFormat}
            onChange={(e) => {
              setDateFormat(e.target.value);
              setSaved(false);
            }}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white"
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Notifications</p>
            <p className="text-xs text-slate-400">
              Enable application notifications preference.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => {
              setNotifications(e.target.checked);
              setSaved(false);
            }}
            className="h-5 w-5 accent-blue-500"
          />
        </div>

        <button
          onClick={saveSettings}
          className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500"
        >
          Save Settings
        </button>

        {saved && (
          <p className="text-sm text-emerald-400">
            Settings saved successfully!
          </p>
        )}
      </div>
    </div>
  );
}


function DataManagementPage({ setSalesDataset }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [uploadError, setUploadError] = useState("");

  const [datasets, setDatasets] = useState([]);

  const filteredDatasets = datasets.filter((dataset) =>
    dataset.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  async function handleUpload() {
    if (!selectedFile) {
      setUploadError("Please select a file first.");
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Upload failed.");
      }

      setUploadResult(result);
      setSalesDataset(result.dataset_id);

      const fileSize = selectedFile.size / (1024 * 1024);
      const extension = selectedFile.name.split(".").pop().toLowerCase();

      setDatasets((previous) => [
        {
          name: result.filename,
          type: extension === "csv" ? "CSV" : "Excel",
          size: fileSize.toFixed(2) + " MB",
          rows: result.total_rows.toLocaleString(),
          status: "Processed",
        },
        ...previous.filter((item) => item.name !== result.filename),
      ]);

      setSelectedFile(null);

    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Data Management</h1>
        <p className="mt-2 text-sm text-slate-400">
          Upload, organize and monitor your business datasets.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          { title: "Total Datasets", value: datasets.length },
          {
            title: "Total Records",
            value: datasets.reduce((total, item) => total + Number(item.rows.replace(/,/g, "")), 0).toLocaleString(),
          },
          {
  title: "Storage Used",
  value:
    datasets.reduce(
      (total, item) => total + Number(item.size.replace(" MB", "")),
      0
    ).toFixed(2) + " MB",
},
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <p className="text-sm text-slate-400">{item.title}</p>
            <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-blue-500/50 bg-[#151f30] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
          📁
        </div>

        <h2 className="mt-4 text-lg font-semibold">Upload Your Dataset</h2>
        <p className="mt-2 text-sm text-slate-400">
          Select a CSV or Excel file to get started.
        </p>

        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => {
            setSelectedFile(e.target.files[0] || null);
            setUploadError("");
            setUploadResult(null);
          }}
          className="mx-auto mt-5 block max-w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
        />

        {selectedFile && (
          <p className="mt-3 text-sm text-emerald-400">
            Selected: {selectedFile.name}
          </p>
        )}

        <button
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
          className="mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload & Analyze"}
        </button>

        {uploadError && (
          <p className="mt-4 text-sm text-red-400">{uploadError}</p>
        )}

        {uploadResult && (
          <p className="mt-4 text-sm text-emerald-400">
            Dataset uploaded and processed successfully!
          </p>
        )}

        <p className="mt-4 text-xs text-slate-500">
          Supported formats: CSV, XLSX and XLS
        </p>
      </div>

      {uploadResult && (
        <div className="space-y-5 rounded-2xl border border-slate-800 bg-[#151f30] p-6">
          <div>
            <h2 className="text-lg font-semibold">Dataset Analysis Results</h2>
            <p className="mt-1 text-sm text-slate-400">
              {uploadResult.filename}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { title: "Total Rows", value: uploadResult.total_rows },
              { title: "Total Columns", value: uploadResult.total_columns },
              { title: "Duplicate Rows", value: uploadResult.duplicate_rows },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-slate-900 p-4">
                <p className="text-sm text-slate-400">{item.title}</p>
                <h3 className="mt-2 text-2xl font-bold">{item.value}</h3>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-3 font-semibold">Missing Values</h3>
            <div className="space-y-2">
              {Object.entries(uploadResult.missing_values).map(([column, count]) => (
                <div key={column} className="flex justify-between rounded-lg bg-slate-900 px-4 py-3 text-sm">
                  <span className="text-slate-300">{column}</span>
                  <span className={count > 0 ? "text-amber-400" : "text-emerald-400"}>
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-semibold">Dataset Preview</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    {uploadResult.column_names.map((column) => (
                      <th key={column} className="px-4 py-3">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {uploadResult.preview.map((row, index) => (
                    <tr key={index} className="border-b border-slate-800">
                      {uploadResult.column_names.map((column) => (
                        <td key={column} className="px-4 py-3 text-slate-300">
                          {row[column]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30]">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="text-lg font-semibold">Dataset Library</h2>
            <p className="mt-1 text-sm text-slate-400">
              Manage your uploaded datasets.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search datasets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-y border-slate-800 bg-slate-900/40 text-xs text-slate-400">
              <tr>
                <th className="px-5 py-4">Dataset Name</th>
                <th className="px-5 py-4">Format</th>
                <th className="px-5 py-4">Size</th>
                <th className="px-5 py-4">Records</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredDatasets.map((dataset) => (
                <tr key={dataset.name} className="border-b border-slate-800/70 last:border-0">
                  <td className="px-5 py-4 font-medium">{dataset.name}</td>
                  <td className="px-5 py-4 text-slate-400">{dataset.type}</td>
                  <td className="px-5 py-4 text-slate-400">{dataset.size}</td>
                  <td className="px-5 py-4">{dataset.rows}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs ${
                      dataset.status === "Processed"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}>
                      {dataset.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredDatasets.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-8 text-center text-slate-400">
                    No matching datasets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}


function DataCleaningPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [cleaning, setCleaning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [numericStrategy, setNumericStrategy] = useState("median");
  const [textStrategy, setTextStrategy] = useState("unknown");
  const [removeDuplicates, setRemoveDuplicates] = useState(true);

  async function handleCleaning() {
    if (!selectedFile) {
      setError("Please select a dataset first.");
      return;
    }

    setCleaning(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("numeric_strategy", numericStrategy);
    formData.append("text_strategy", textStrategy);
    formData.append("remove_duplicates", removeDuplicates);

    try {
      const response = await fetch(`${API_BASE_URL}/clean`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Data cleaning failed.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCleaning(false);
    }
  }

  function downloadCleanedCSV() {
    if (!result || !result.cleaned_data.length) {
      return;
    }

    const headers = Object.keys(result.cleaned_data[0]);

    const csvRows = [
      headers.join(","),
      ...result.cleaned_data.map((row) =>
        headers.map((header) => {
          const value = String(row[header] ?? "");
          return `"${value.replace(/"/g, '""')}"`;
        }).join(",")
      ),
    ];

    const csvContent = csvRows.join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = result.filename.replace(/\.[^/.]+$/, "") + "_cleaned.csv";

    link.click();

    URL.revokeObjectURL(url);
  }


  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Advanced Data Cleaning</h1>
        <p className="mt-2 text-sm text-slate-400">
          Analyse data quality, remove duplicates and handle missing values.
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-blue-500/50 bg-[#151f30] p-8 text-center">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
          🧹
        </div>

        <h2 className="mt-4 text-lg font-semibold">
          Upload Dataset for Cleaning
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Choose a CSV or Excel dataset to analyse and clean.
        </p>

        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) => {
            setSelectedFile(e.target.files[0] || null);
            setResult(null);
            setError("");
          }}
          className="mx-auto mt-5 block max-w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
        />

        {selectedFile && (
          <p className="mt-3 text-sm text-emerald-400">
            Selected: {selectedFile.name}
          </p>
        )}

        <div className="mt-5 grid grid-cols-1 gap-4 text-left md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Missing Numeric Values
            </label>

            <select
              value={numericStrategy}
              onChange={(e) => setNumericStrategy(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
            >
              <option value="median">Median</option>
              <option value="mean">Mean</option>
              <option value="mode">Mode</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Missing Text Values
            </label>

            <select
              value={textStrategy}
              onChange={(e) => setTextStrategy(e.target.value)}
              className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-sm text-white"
            >
              <option value="unknown">Fill with Unknown</option>
              <option value="mode">Fill with Mode</option>
            </select>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-gray-900 p-4 md:col-span-2">
            <input
              type="checkbox"
              checked={removeDuplicates}
              onChange={(e) => setRemoveDuplicates(e.target.checked)}
              className="h-4 w-4 accent-blue-500"
            />

            <label className="text-sm text-gray-300">
              Remove duplicate rows
            </label>
          </div>

        </div>

        <button
          onClick={handleCleaning}
          disabled={!selectedFile || cleaning}
          className="mt-5 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {cleaning ? "Cleaning Dataset..." : "Analyze & Clean Dataset"}
        </button>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}

      </div>

      {result && (
        <div className="space-y-6">

          <div>
            <h2 className="text-xl font-bold">Cleaning Results</h2>
            <p className="mt-1 text-sm text-slate-400">
              {result.filename}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

            <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5">
              <p className="text-sm text-slate-400">Original Rows</p>
              <h3 className="mt-3 text-2xl font-bold">
                {result.original_analysis.total_rows}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5">
              <p className="text-sm text-slate-400">Cleaned Rows</p>
              <h3 className="mt-3 text-2xl font-bold">
                {result.cleaned_analysis.total_rows}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-5">
              <p className="text-sm text-slate-400">Data Quality Score</p>
              <h3 className="mt-3 text-2xl font-bold text-emerald-400">
                {result.cleaned_analysis.data_quality_score}%
              </h3>
            </div>

          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
              <h3 className="font-semibold">Before Cleaning</h3>

              <div className="mt-5 space-y-4 text-sm">
                <p className="flex justify-between">
                  <span className="text-slate-400">Missing Values</span>
                  <span>{result.original_analysis.total_missing_values}</span>
                </p>

                <p className="flex justify-between">
                  <span className="text-slate-400">Duplicate Rows</span>
                  <span>{result.original_analysis.duplicate_rows}</span>
                </p>

                <p className="flex justify-between">
                  <span className="text-slate-400">Quality Score</span>
                  <span>{result.original_analysis.data_quality_score}%</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
              <h3 className="font-semibold">After Cleaning</h3>

              <div className="mt-5 space-y-4 text-sm">
                <p className="flex justify-between">
                  <span className="text-slate-400">Missing Values</span>
                  <span className="text-emerald-400">
                    {result.cleaned_analysis.total_missing_values}
                  </span>
                </p>

                <p className="flex justify-between">
                  <span className="text-slate-400">Duplicate Rows</span>
                  <span className="text-emerald-400">
                    {result.cleaned_analysis.duplicate_rows}
                  </span>
                </p>

                <p className="flex justify-between">
                  <span className="text-slate-400">Quality Score</span>
                  <span className="text-emerald-400">
                    {result.cleaned_analysis.data_quality_score}%
                  </span>
                </p>
              </div>
            </div>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <h3 className="mb-4 font-semibold">
              Detected Column Data Types
            </h3>

            <div className="space-y-2">
              {Object.entries(result.cleaned_analysis.data_types).map(
                ([column, type]) => (
                  <div
                    key={column}
                    className="flex justify-between rounded-lg bg-slate-900 px-4 py-3 text-sm"
                  >
                    <span>{column}</span>
                    <span className="text-blue-400">{type}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <h3 className="mb-4 font-semibold">
              Cleaned Dataset Preview
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    {Object.keys(result.cleaned_preview[0] || {}).map(
                      (column) => (
                        <th key={column} className="px-4 py-3">
                          {column}
                        </th>
                      )
                    )}
                  </tr>
                </thead>

                <tbody>
                  {result.cleaned_preview.map((row, index) => (
                    <tr key={index} className="border-b border-slate-800">
                      {Object.values(row).map((value, i) => (
                        <td key={i} className="px-4 py-3 text-slate-300">
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <div>
              <h3 className="font-semibold">Download Cleaned Dataset</h3>
              <p className="mt-1 text-sm text-slate-400">
                Export all cleaned rows as a CSV file.
              </p>
            </div>

            <button
              onClick={downloadCleanedCSV}
              disabled={!result.cleaned_data?.length}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              Download CSV
            </button>
          </div>


        </div>
      )}

    </div>
  );
}
function PredictiveAnalyticsPage({ dataset, currency }) {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dataset) {
      setForecast(null);
      return;
    }

    async function fetchForecast() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/analytics/forecast/${dataset}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Forecast calculation failed.");
        }

        setForecast(data);
      } catch (err) {
  setForecast(null);
  setError(err.message);
} finally {
        setLoading(false);
      }
    }

    fetchForecast();
  }, [dataset]);
  const historicalSales = forecast?.historical_sales || [];

const firstSale = historicalSales[0] || 0;
const lastSale = historicalSales[historicalSales.length - 1] || 0;

const salesTrend =
  lastSale > firstSale
    ? "increasing"
    : lastSale < firstSale
    ? "decreasing"
    : "stable";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Predictive Analytics</h1>
        <p className="mt-2 text-sm text-slate-400">
          Explore business forecasts and future performance trends.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-blue-400">
          Calculating sales forecast...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {!dataset && (
        <p className="rounded-xl border border-slate-700 bg-[#151f30] p-4 text-sm text-slate-400">
          Upload a sales dataset in Data Management to view forecasts.
        </p>
      )}

      {forecast && (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[
              {
                title: "Predicted Revenue",
                value: new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: currency,
}).format(forecast.predicted_total),
                change: "4 forecast periods",
              },
              {
                title: "Average Sales",
                value: new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: currency,
}).format(forecast.average_sales),
                change: "Historical average",
              },
              {
                title: "Forecast Confidence",
                value: "Not calculated",
                change: "Requires model validation",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-[#151f30] p-6"
              >
                <p className="text-sm text-slate-400">{item.title}</p>
                <h2 className="mt-4 text-2xl font-bold">{item.value}</h2>
                <p className="mt-3 text-sm text-emerald-400">{item.change}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <h2 className="text-lg font-semibold">Revenue Forecast</h2>

            <p className="mt-1 text-sm text-slate-400">
              Historical transaction sales and average-based estimates.
            </p>

            <Plot
              data={[
                {
                  x: forecast.historical_sales.map(
                    (_, index) => `Sale ${index + 1}`
                  ),
                  y: forecast.historical_sales,
                  type: "scatter",
                  mode: "lines+markers",
                  name: "Historical Sales",
                  line: { color: "#3b82f6", width: 3 },
                },
                {
                  x: forecast.forecast_periods,
                  y: forecast.predicted_sales,
                  type: "scatter",
                  mode: "lines+markers",
                  name: "Baseline Estimates",
                  line: {
                    color: "#a78bfa",
                    width: 3,
                    dash: "dash",
                  },
                },
              ]}
              layout={{
                autosize: true,
                height: 350,
                paper_bgcolor: "transparent",
                plot_bgcolor: "transparent",
                font: { color: "#94a3b8" },
                margin: { l: 70, r: 20, t: 20, b: 50 },
                xaxis: { gridcolor: "rgba(148,163,184,0.08)" },
                yaxis: {
                  gridcolor: "rgba(148,163,184,0.12)",
                  tickprefix: currency === "INR" ? "₹" : currency === "USD" ? "$" : currency === "EUR" ? "€" : "£",
                },
                legend: { orientation: "h", y: -0.2 },
              }}
              config={{ responsive: true, displayModeBar: false }}
              style={{ width: "100%" }}
              useResizeHandler
            />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
            <h2 className="text-lg font-semibold">Forecast Insights</h2>

            <p className="mt-3 text-sm text-slate-300">
              The current baseline estimates use the historical average sales
              value. They are not a trained machine-learning prediction.
            </p>
          </div>
          <div className="rounded-2xl border border-blue-500/20 bg-[#151f30] p-6">
  <div className="flex items-center gap-3">
    <span className="text-2xl">✨</span>
    <div>
      <h2 className="text-lg font-semibold">AI Business Insights</h2>
      <p className="text-xs text-blue-400">Automated business analysis</p>
    </div>
  </div>

  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
    <div className="rounded-xl bg-slate-900 p-4">
      <p className="text-sm text-slate-400">Sales Trend</p>
      <h3 className="mt-2 text-xl font-semibold capitalize">{salesTrend}</h3>
      <p className="mt-2 text-xs text-slate-400">
        Based on the first and latest historical sales values.
      </p>
    </div>

    <div className="rounded-xl bg-slate-900 p-4">
      <p className="text-sm text-slate-400">Average Sales</p>
      <h3 className="mt-2 text-xl font-semibold">
        {new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: currency,
        }).format(forecast.average_sales)}
      </h3>
      <p className="mt-2 text-xs text-slate-400">
        Use this as a baseline when monitoring performance.
      </p>
    </div>

    <div className="rounded-xl bg-slate-900 p-4 sm:col-span-2">
      <p className="text-sm text-slate-400">Business Recommendation</p>
      <p className="mt-2 text-sm text-slate-300">
        {salesTrend === "increasing"
          ? "Sales are trending upward. Identify the factors contributing to growth and maintain those strategies."
          : salesTrend === "decreasing"
          ? "Sales are trending downward. Review pricing, customer demand and product performance."
          : "Sales appear stable. Explore opportunities to improve revenue and customer engagement."}
      </p>
    </div>
  </div>
</div>
        </>
      )}
    </div>
  );
}

function ReportsPage({ dataset, currency }) {
  const [period, setPeriod] = useState("Monthly");
  const [generating, setGenerating] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [reports, setReports] = useState([]);
  const [preview, setPreview] = useState(null);
const [loadingPreview, setLoadingPreview] = useState(false);
const fetchReportPreview = async () => {
  if (!dataset) {
    setPreview(null);
    return;
  }

  setLoadingPreview(true);

  try {
    const response = await fetch(
      `${API_BASE_URL}/analytics/sales/${dataset}`
    );

    if (!response.ok) {
      throw new Error("Could not load report preview.");
    }

    const result = await response.json();
    setPreview(result);

  } catch (err) {
    console.error(err);
    setPreview(null);

  } finally {
    setLoadingPreview(false);
  }
};
  const refreshReportHistory = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reports/history`
    );

    if (!response.ok) {
      throw new Error("Could not load report history.");
    }

    const result = await response.json();
    setReports(result.reports || []);
  } catch (err) {
    console.error(err);
  }
};
const handleClearHistory = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to clear all report history?"
  );

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/reports/history`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("Could not clear report history.");
    }

    setReports([]);
    setSuccess("Report history cleared successfully!");
    setError("");

  } catch (err) {
    setError(err.message);
  }
};

useEffect(() => {
  refreshReportHistory();
}, []);
useEffect(() => {
  fetchReportPreview();
}, [dataset]);

  const handleGenerateReport = async () => {
    if (!dataset) {
      setError("Please upload a dataset in Data Management first.");
      return;
    }

    setGenerating(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/reports/excel/${dataset}?period=${period}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.detail || "Report generation failed.");
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `InsightIQ_${period}_Report.xlsx`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);

      setSuccess("Your Excel report has been generated and downloaded successfully!");
      await refreshReportHistory();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setGenerating(false);
    }
  };

  const handleGeneratePDF = async () => {
    if (!dataset) {
      setError("Please upload a dataset in Data Management first.");
      return;
    }

    setGeneratingPDF(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/reports/pdf/${dataset}?period=${period}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.detail || "PDF generation failed.");
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `InsightIQ_${period}_Report.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);

      setSuccess("Your PDF report has been generated and downloaded successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setGeneratingPDF(false);
    }
  };

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Business Reports</h1>
        <p className="mt-2 text-sm text-slate-400">
          Review and organise your business performance reports.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
  <h2 className="text-lg font-semibold">Business Performance Preview</h2>

  <p className="mt-1 text-sm text-slate-400">
    Key business metrics from your uploaded dataset.
  </p>

  {loadingPreview ? (
    <p className="mt-5 text-sm text-slate-400">
      Loading report preview...
    </p>
  ) : preview ? (
    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

      <div className="rounded-xl bg-slate-900/70 p-5">
        <p className="text-sm text-slate-400">Total Sales</p>
        <h3 className="mt-2 text-2xl font-bold">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency,
          }).format(preview.total_sales)}
        </h3>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-5">
        <p className="text-sm text-slate-400">Total Orders</p>
        <h3 className="mt-2 text-2xl font-bold">
          {preview.total_orders}
        </h3>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-5">
        <p className="text-sm text-slate-400">Average Order Value</p>
        <h3 className="mt-2 text-2xl font-bold">
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency,
          }).format(preview.average_order_value)}
        </h3>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-5">
        <p className="text-sm text-slate-400">Top Product</p>
        <h3 className="mt-2 text-lg font-bold">
          {preview.top_product?.product || "Not available"}
        </h3>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-5">
        <p className="text-sm text-slate-400">Best-Performing Region</p>
        <h3 className="mt-2 text-lg font-bold">
          {preview.top_region?.region || "Not available"}
        </h3>
      </div>

    </div>
  ) : (
    <p className="mt-5 text-sm text-amber-400">
      Upload a dataset with Quantity and Price columns to view the preview.
    </p>
  )}
</div>

      <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
        <h2 className="text-lg font-semibold">Generate a Report</h2>

        <label className="mt-5 block text-sm text-slate-400">
          Select Report Period
        </label>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white sm:max-w-xs"
        >
          <option value="Monthly">Monthly</option>
          <option value="Quarterly">Quarterly</option>
          <option value="Yearly">Yearly</option>
        </select>

        <div className="mt-5 rounded-xl bg-slate-900/70 p-5">
          <p className="text-sm text-slate-400">
            Selected report period
          </p>

          <h3 className="mt-2 text-xl font-semibold">
            {period} Report
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Generate an Excel workbook containing dataset information,
            missing values, duplicate rows and the complete dataset.
          </p>

          {!dataset && (
            <p className="mt-4 text-sm text-amber-400">
              Please upload a dataset in Data Management before generating reports.
            </p>
          )}

          <button
            onClick={handleGenerateReport}
            disabled={!dataset || generating}
            className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {generating
              ? "Generating Report..."
              : "Generate & Download Excel Report"}
          </button>

          <button
            onClick={handleGeneratePDF}
            disabled={!dataset || generatingPDF}
            className="mt-3 rounded-xl border border-violet-500 bg-violet-600/10 px-5 py-3 text-sm font-medium text-violet-300 transition hover:bg-violet-600/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {generatingPDF
              ? "Generating PDF..."
              : "Generate & Download PDF Report"}
          </button>

          {error && (
            <p className="mt-4 text-sm text-red-400">
              {error}
            </p>
          )}

          {success && (
            <p className="mt-4 text-sm text-emerald-400">
              {success}
            </p>
          )}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#151f30]">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
  <div>
    <h2 className="text-lg font-semibold">Recent Reports</h2>
    <p className="mt-1 text-sm text-slate-400">
      Your business reporting history.
    </p>
  </div>

  <button
    onClick={handleClearHistory}
    disabled={reports.length === 0}
    className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
  >
    Clear History
  </button>
</div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-y border-slate-800 bg-slate-900/40 text-xs text-slate-400">
              <tr>
                <th className="px-5 py-4">Report Name</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr
                  key={report.name}
                  className="border-b border-slate-800/70 last:border-0"
                >
                  <td className="px-5 py-4 font-medium">
                    {report.name}
                  </td>
                  <td className="px-5 py-4 text-slate-400">
                    {report.date}
                  </td>
                  <td className="px-5 py-4 text-slate-400">
                    {report.type}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        report.status === "Ready"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-amber-500/10 text-amber-400"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [currency, setCurrency] = useState(() => {
  const saved = localStorage.getItem("insightiq_settings");
  return saved ? JSON.parse(saved).currency || "INR" : "INR";
});
  const [overviewAnalytics, setOverviewAnalytics] = useState(null);
const [overviewLoading, setOverviewLoading] = useState(false);
  const [salesDataset, setSalesDataset] = useState(() => {
  return localStorage.getItem("insightiq_dataset_id");
});

useEffect(() => {
  let cancelled = false;

  const fetchOverviewAnalytics = async () => {
    if (!salesDataset) {
      setOverviewAnalytics(null);
      setOverviewLoading(false);
      return;
    }

    setOverviewLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/analytics/sales/${salesDataset}`
      );

      if (!response.ok) {
        throw new Error("Could not load overview analytics.");
      }

      const result = await response.json();

      if (!cancelled) {
        setOverviewAnalytics(result);
      }

    } catch (error) {
      console.error(error);

      if (!cancelled) {
        setOverviewAnalytics(null);
      }

    } finally {
      if (!cancelled) {
        setOverviewLoading(false);
      }
    }
  };

  fetchOverviewAnalytics();

  return () => {
    cancelled = true;
  };
}, [salesDataset]);

const stats = [
  {
    title: "Total Revenue",
    value: overviewLoading
      ? "Loading..."
      : overviewAnalytics
      ? new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: currency,
        }).format(overviewAnalytics.total_sales)
      : "—",
    change: "From uploaded dataset",
    positive: true,
    icon: DollarSign,
    color: "bg-blue-500/15 text-blue-400",
  },
  {
    title: "Total Orders",
    value: overviewLoading
      ? "Loading..."
      : overviewAnalytics
      ? overviewAnalytics.total_orders.toLocaleString("en-IN")
      : "—",
    change: "Total recorded orders",
    positive: true,
    icon: Package,
    color: "bg-amber-500/15 text-amber-400",
  },
  {
    title: "Average Order Value",
    value: overviewLoading
      ? "Loading..."
      : overviewAnalytics
? new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
  }).format(overviewAnalytics.average_order_value)      : "—",
    change: "Average revenue per order",
    positive: true,
    icon: TrendingUp,
    color: "bg-emerald-500/15 text-emerald-400",
  },
  {
    title: "Top Product",
    value: overviewLoading
      ? "Loading..."
      : overviewAnalytics?.top_product?.product || "—",
    change: "Highest revenue product",
    positive: true,
    icon: Wallet,
    color: "bg-violet-500/15 text-violet-400",
  },
];
    const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return <h1>Business Overview</h1>;

      case "Sales Analytics":
  return <SalesAnalytics dataset={salesDataset} currency={currency} />;

      case "Orders":
  return <OrdersPage dataset={salesDataset} currency={currency} />;

      case "Customers":
  return <CustomersPage dataset={salesDataset} />;

            case "Data Management":
              return (
              <DataManagementPage
              setSalesDataset={setSalesDataset}
              />
            );
            case "Settings":
  return <SettingsPage currency={currency} setCurrency={setCurrency} />;
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage your InsightIQ application preferences.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#151f30] p-6">
        <h2 className="text-lg font-semibold">General Settings</h2>
        <p className="mt-2 text-sm text-slate-400">
          Settings options will be available here.
        </p>
      </div>
    </div>
  );

      case "Data Cleaning":
        return <DataCleaningPage />;

      case "Predictive Analytics":
  return <PredictiveAnalyticsPage dataset={salesDataset} currency={currency} />;

     case "Reports":
  return <ReportsPage dataset={salesDataset} currency={currency} />;

      default:
        return <h1>Business Overview</h1>;
    }
  };

  return (
  <div className="min-h-screen bg-[#0b1120] text-white">
    <Sidebar
    activePage={activePage}
    setActivePage={setActivePage}
    />
    <main className="min-h-screen pl-64">
      <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-800 bg-[#0b1120]/95 px-8 backdrop-blur">
          <div>
            <h2 className="text-lg font-semibold">{activePage}</h2>
            <p className="text-xs text-slate-400">
              Monitor your business performance
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button className="hidden items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-400 sm:flex">
              <Search size={17} />
              Search
            </button>

            <button className="relative text-slate-400 hover:text-white">
              <Bell size={21} />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-blue-500" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold">
              IQ
            </div>
          </div>
        </header>
        <section className="p-8">
        {activePage === "Overview" ? (
          <>
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">Welcome to InsightIQ</h1>
              <p className="mt-2 text-sm text-slate-400">
                Here's what's happening with your business today.
                </p>
                </div>
                <button
  onClick={() => setActivePage("Reports")}
  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500"
>
  <Download size={17} />
  Download Report
</button>
                  </div>
                  {!salesDataset && (
  <div className="mb-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
    <h3 className="font-semibold text-blue-400">
      Welcome to InsightIQ!
    </h3>
    <p className="mt-2 text-sm text-slate-400">
      Upload your business dataset to start viewing sales analytics,
      revenue trends, product performance, and recent transactions.
    </p>
    <button
      onClick={() => setActivePage("Data Management")}
      className="mt-4 rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold hover:bg-blue-500"
    >
      Upload Dataset
    </button>
  </div>
)}

<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => (
                      <StatCard key={stat.title} stat={stat} />
                      ))}
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
                        <div className="xl:col-span-2">
                          <RevenueChart analytics={overviewAnalytics} currency={currency} />
                          </div>
                          <div>
                            <SalesChart analytics={overviewAnalytics} currency={currency} />
                            </div>
                            </div>
                            <Transactions dataset={salesDataset} currency={currency} />
                            </>
                            ) : (
                              renderPage()
                              )}
                              <footer className="py-8 text-center text-xs text-slate-500">
                                © 2026 InsightIQ. Business Intelligence & Predictive Analytics.
                                </footer>
                                </section>
                                </main>
                                </div>
                              );
                            }


export default App;
