import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Filter,
  LayoutDashboard,
  ListChecks,
  Plus,
  Search,
  Trash2,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const initialTasks = [
  {
    id: 1,
    title: "Design dashboard layout",
    description: "Create responsive layout for web admin panel.",
    status: "Completed",
    priority: "High",
    dueDate: "2026-06-02",
  },
  {
    id: 2,
    title: "Create Django REST endpoints",
    description: "Prepare CRUD endpoints for task module.",
    status: "In Progress",
    priority: "High",
    dueDate: "2026-06-05",
  },
  {
    id: 3,
    title: "Connect React frontend with API",
    description: "Fetch, create, update, and delete tasks from backend.",
    status: "In Progress",
    priority: "Medium",
    dueDate: "2026-06-08",
  },
  {
    id: 4,
    title: "Mobile responsive testing",
    description: "Check UI on tablet and mobile breakpoints.",
    status: "Pending",
    priority: "Low",
    dueDate: "2026-06-12",
  },
];

const statusOptions = ["All", "Pending", "In Progress", "Completed"];

export default function TaskManagerDemo() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;
  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;
  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: form.title,
      description: form.description || "No description added.",
      status: "Pending",
      priority: form.priority,
      dueDate: form.dueDate || "No due date",
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);

    setForm({
      title: "",
      description: "",
      priority: "Medium",
      dueDate: "",
    });
  }

  function toggleTaskStatus(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) return task;

        const nextStatus =
          task.status === "Pending"
            ? "In Progress"
            : task.status === "In Progress"
              ? "Completed"
              : "Pending";

        return {
          ...task,
          status: nextStatus,
        };
      }),
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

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

        <div className="rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/30">
          <header className="border-b border-slate-800 p-6">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                  <ListChecks className="h-4 w-4" />
                  Task Manager Demo
                </div>

                <h1 className="text-3xl font-black text-white sm:text-4xl">
                  React + Django API Style Task App
                </h1>

                <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                  A production-style task management interface designed like a
                  React frontend connected to a Django REST API.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <div className="rounded-full bg-cyan-400/10 p-3 text-cyan-300">
                  <User className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm text-slate-500">Logged in as</p>
                  <p className="font-bold text-white">Developer</p>
                </div>
              </div>
            </div>
          </header>

          <main className="grid gap-6 p-6 xl:grid-cols-[0.8fr_1.2fr]">
            <aside className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <StatBox
                  icon={<LayoutDashboard />}
                  label="Total Tasks"
                  value={totalTasks}
                />
                <StatBox
                  icon={<CheckCircle2 />}
                  label="Completed"
                  value={completedTasks}
                />
                <StatBox
                  icon={<Clock />}
                  label="In Progress"
                  value={progressTasks}
                />
                <StatBox
                  icon={<Circle />}
                  label="Pending"
                  value={pendingTasks}
                />
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-800 bg-slate-950 p-6"
              >
                <h2 className="mb-5 text-xl font-bold text-white">
                  Create New Task
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm text-slate-400">
                      Task Title
                    </label>
                    <input
                      value={form.title}
                      onChange={(event) =>
                        setForm({ ...form, title: event.target.value })
                      }
                      placeholder="Enter task title"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-400">
                      Description
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(event) =>
                        setForm({ ...form, description: event.target.value })
                      }
                      placeholder="Enter task details"
                      rows="4"
                      className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm text-slate-400">
                        Priority
                      </label>
                      <select
                        value={form.priority}
                        onChange={(event) =>
                          setForm({ ...form, priority: event.target.value })
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm text-slate-400">
                        Due Date
                      </label>
                      <input
                        type="date"
                        value={form.dueDate}
                        onChange={(event) =>
                          setForm({ ...form, dueDate: event.target.value })
                        }
                        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-300">
                    <Plus className="h-5 w-5" />
                    Add Task
                  </button>
                </div>
              </form>
            </aside>

            <section className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
              <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Tasks</h2>
                  <p className="text-sm text-slate-500">
                    Manage project tasks and track progress
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
                    <Search className="h-4 w-4 text-slate-500" />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search tasks..."
                      className="w-full bg-transparent text-sm outline-none placeholder:text-slate-600"
                    />
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
                    <Filter className="h-4 w-4 text-slate-500" />
                    <select
                      value={filter}
                      onChange={(event) => setFilter(event.target.value)}
                      className="bg-transparent text-sm text-white outline-none"
                    >
                      {statusOptions.map((option) => (
                        <option key={option} className="bg-slate-900">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
                    <p className="font-semibold text-slate-300">
                      No tasks found.
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                      Try changing your search or filter.
                    </p>
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={() => toggleTaskStatus(task.id)}
                      onDelete={() => deleteTask(task.id)}
                    />
                  ))
                )}
              </div>
            </section>
          </main>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold text-white">Project Summary</h2>

          <p className="mt-3 leading-7 text-slate-400">
            This demo shows a full-stack style task manager frontend. In a real
            production project, the local state actions here can be replaced
            with Django REST API calls for authentication, task creation, task
            updates, filtering, and deletion.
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

function StatBox({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
      <div className="mb-4 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
        {icon}
      </div>

      <p className="text-sm text-slate-500">{label}</p>
      <h3 className="mt-1 text-3xl font-black text-white">{value}</h3>
    </div>
  );
}

function TaskCard({ task, onToggle, onDelete }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex gap-4">
          <button
            onClick={onToggle}
            className="mt-1 text-slate-500 hover:text-cyan-300"
            title="Change status"
          >
            {task.status === "Completed" ? (
              <CheckCircle2 className="h-6 w-6 text-emerald-300" />
            ) : (
              <Circle className="h-6 w-6" />
            )}
          </button>

          <div>
            <h3
              className={`text-lg font-bold ${
                task.status === "Completed"
                  ? "text-slate-500 line-through"
                  : "text-white"
              }`}
            >
              {task.title}
            </h3>

            <p className="mt-2 leading-6 text-slate-400">{task.description}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />

              <span className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                <CalendarDays className="h-3 w-3" />
                {task.dueDate}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onDelete}
          className="inline-flex items-center justify-center rounded-xl border border-red-500/20 p-3 text-red-300 hover:bg-red-500/10"
          title="Delete task"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </article>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-400/10 text-yellow-300",
    "In Progress": "bg-blue-400/10 text-blue-300",
    Completed: "bg-emerald-400/10 text-emerald-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[status] || "bg-slate-800 text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    Low: "bg-slate-700 text-slate-300",
    Medium: "bg-purple-400/10 text-purple-300",
    High: "bg-red-400/10 text-red-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${
        styles[priority] || "bg-slate-800 text-slate-300"
      }`}
    >
      {priority}
    </span>
  );
}
