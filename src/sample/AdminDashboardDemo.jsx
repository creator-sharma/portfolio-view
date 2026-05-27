import {
  Activity,
  ArrowLeft,
  BarChart3,
  Bell,
  Calendar,
  CreditCard,
  DollarSign,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Revenue",
    value: "₹4,82,500",
    change: "+18.2%",
    icon: <DollarSign />,
  },
  {
    title: "Orders",
    value: "1,284",
    change: "+12.5%",
    icon: <ShoppingCart />,
  },
  {
    title: "Customers",
    value: "8,420",
    change: "+9.8%",
    icon: <Users />,
  },
  {
    title: "Products",
    value: "342",
    change: "+4.1%",
    icon: <Package />,
  },
];

const orders = [
  {
    id: "#ORD-1001",
    customer: "Arjun Mehta",
    product: "Premium Plan",
    amount: "₹12,999",
    status: "Paid",
  },
  {
    id: "#ORD-1002",
    customer: "Priya Sharma",
    product: "Mobile App Setup",
    amount: "₹24,500",
    status: "Pending",
  },
  {
    id: "#ORD-1003",
    customer: "Rahul Nair",
    product: "Dashboard UI",
    amount: "₹8,999",
    status: "Paid",
  },
  {
    id: "#ORD-1004",
    customer: "Sneha Iyer",
    product: "API Integration",
    amount: "₹15,000",
    status: "Failed",
  },
];

const chartBars = [35, 58, 42, 75, 64, 88, 70];

export default function AdminDashboardDemo() {
  return (
    <section className="min-h-screen bg-slate-950">
      <div className="container-padding mx-auto max-w-7xl py-10">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/30">
          <div className="grid min-h-[760px] lg:grid-cols-[260px_1fr]">
            <aside className="hidden border-r border-slate-800 bg-slate-950/80 p-6 lg:block">
              <div className="mb-10">
                <h1 className="text-2xl font-black text-white">DashPro</h1>
                <p className="mt-1 text-sm text-slate-500">Admin Dashboard</p>
              </div>

              <nav className="space-y-2">
                <SidebarItem active icon={<BarChart3 />} label="Dashboard" />
                <SidebarItem icon={<ShoppingCart />} label="Orders" />
                <SidebarItem icon={<Users />} label="Customers" />
                <SidebarItem icon={<Package />} label="Products" />
                <SidebarItem icon={<CreditCard />} label="Payments" />
                <SidebarItem icon={<Settings />} label="Settings" />
              </nav>
            </aside>

            <main className="bg-slate-950">
              <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/70 px-6 py-5">
                <div className="flex items-center gap-4">
                  <button className="lg:hidden">
                    <Menu />
                  </button>

                  <div>
                    <h2 className="text-xl font-bold text-white">Dashboard</h2>
                    <p className="text-sm text-slate-500">
                      Overview of your business performance
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="hidden items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-4 py-2 md:flex">
                    <Search className="h-4 w-4 text-slate-500" />
                    <input
                      placeholder="Search..."
                      className="w-44 bg-transparent text-sm outline-none placeholder:text-slate-600"
                    />
                  </div>

                  <button className="rounded-full border border-slate-700 p-2 text-slate-400 hover:text-cyan-300">
                    <Bell className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="space-y-8 p-6">
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {stats.map((item) => (
                    <StatCard key={item.title} item={item} />
                  ))}
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                    <div className="mb-8 flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          Revenue Analytics
                        </h3>
                        <p className="text-sm text-slate-500">
                          Weekly performance overview
                        </p>
                      </div>

                      <button className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
                        <Calendar className="h-4 w-4" />
                        This Week
                      </button>
                    </div>

                    <div className="flex h-72 items-end gap-4">
                      {chartBars.map((height, index) => (
                        <div
                          key={index}
                          className="flex flex-1 flex-col items-center gap-3"
                        >
                          <div
                            className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-blue-400"
                            style={{ height: `${height}%` }}
                          />
                          <span className="text-xs text-slate-500">
                            D{index + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                    <h3 className="text-xl font-bold text-white">
                      Activity Feed
                    </h3>

                    <div className="mt-6 space-y-5">
                      <ActivityItem
                        title="New order received"
                        text="Premium Plan purchased"
                        time="2 min ago"
                      />
                      <ActivityItem
                        title="Payment completed"
                        text="Invoice #INV-203 paid"
                        time="18 min ago"
                      />
                      <ActivityItem
                        title="New customer joined"
                        text="Customer account created"
                        time="42 min ago"
                      />
                      <ActivityItem
                        title="Server status healthy"
                        text="All APIs are responding"
                        time="1 hour ago"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Recent Orders
                      </h3>
                      <p className="text-sm text-slate-500">
                        Latest customer transactions
                      </p>
                    </div>

                    <button className="rounded-full bg-cyan-400 px-5 py-2 text-sm font-bold text-slate-950">
                      View All
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left">
                      <thead>
                        <tr className="border-b border-slate-800 text-sm text-slate-500">
                          <th className="py-4">Order ID</th>
                          <th>Customer</th>
                          <th>Product</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {orders.map((order) => (
                          <tr
                            key={order.id}
                            className="border-b border-slate-800/70 text-sm"
                          >
                            <td className="py-4 font-semibold text-cyan-300">
                              {order.id}
                            </td>
                            <td className="text-slate-300">{order.customer}</td>
                            <td className="text-slate-400">{order.product}</td>
                            <td className="font-semibold text-white">
                              {order.amount}
                            </td>
                            <td>
                              <StatusBadge status={order.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold text-white">Project Summary</h2>

          <p className="mt-3 leading-7 text-slate-400">
            This is a frontend admin dashboard sample built with React, Vite,
            Tailwind CSS, and reusable UI components. It demonstrates responsive
            layout, dashboard cards, analytics UI, tables, sidebar navigation,
            activity feed, and production-style interface design.
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            This is a self-created sample project for portfolio demonstration.
            It does not include company code, private data, client information,
            or confidential business logic.
          </p>
        </div>
      </div>
    </section>
  );
}

function SidebarItem({ icon, label, active }) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
        active
          ? "bg-cyan-400 text-slate-950"
          : "text-slate-400 hover:bg-slate-900 hover:text-white"
      }`}
    >
      <span className="h-5 w-5">{icon}</span>
      {label}
    </button>
  );
}

function StatCard({ item }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
          {item.icon}
        </div>

        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
          {item.change}
        </span>
      </div>

      <p className="text-sm text-slate-500">{item.title}</p>
      <h3 className="mt-2 text-2xl font-black text-white">{item.value}</h3>
    </div>
  );
}

function ActivityItem({ title, text, time }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 rounded-full bg-cyan-400/10 p-2 text-cyan-300">
        <Activity className="h-4 w-4" />
      </div>

      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-sm text-slate-500">{text}</p>
        <p className="mt-1 text-xs text-slate-600">{time}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-emerald-400/10 text-emerald-300",
    Pending: "bg-yellow-400/10 text-yellow-300",
    Failed: "bg-red-400/10 text-red-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[status] || "bg-slate-700 text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}
