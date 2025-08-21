import { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, CalendarDays, CheckCircle2, ArrowDownUp } from "lucide-react";

// Simple UI components
function Card({ children, className }) {
  return <div className={`rounded-2xl border shadow ${className}`}>{children}</div>;
}
function CardContent({ children, className }) {
  return <div className={className}>{children}</div>;
}
function Button({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={`flex items-center justify-center px-4 py-2 rounded-2xl font-medium shadow ${className}`}
    >
      {children}
    </button>
  );
}
function Input({ ...props }) {
  return <input {...props} className="border rounded-xl p-2 w-full" />;
}
function Textarea({ ...props }) {
  return <textarea {...props} className="border rounded-xl p-2 w-full" />;
}
function Select({ value, onChange, children, className }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`border rounded-xl p-2 bg-white text-black ${className}`}
    >
      {children}
    </select>
  );
}
function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}

export default function TodoDashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [sortBy, setSortBy] = useState("created");

  const addTask = () => {
    if (!title) return;
    const newTask = {
      id: Date.now(),
      title,
      desc,
      priority,
      done: false,
      created: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setTitle("");
    setDesc("");
    setPriority("Medium");
  };

  const toggleDone = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const updatePriority = (id, newPriority) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, priority: newPriority } : t)));
  };

  const getPriorityCardColor = (p) => {
    switch (p) {
      case "High":
        return "bg-red-100 border-red-300"; // soft red tone
      case "Medium":
        return "bg-yellow-100 border-yellow-300"; // soft yellow tone
      case "Low":
        return "bg-green-100 border-green-300"; // soft green tone
      default:
        return "bg-white border-gray-200";
    }
  };

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const completed = tasks.filter((t) => t.done).length;

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === "priority") {
      const order = { High: 1, Medium: 2, Low: 3 };
      return order[a.priority] - order[b.priority];
    }
    if (sortBy === "name") {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === "created") {
      return b.created - a.created;
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-bold text-[#D9B300]">⚡ To‑Do Dashboard</h1>
        <div className="flex items-center gap-2 text-gray-700 mt-2 md:mt-0">
          <CalendarDays className="w-5 h-5 text-[#D9B300]" />
          <span className="font-medium">{today}</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Total Tasks</h2>
          <p className="text-3xl font-bold text-[#D9B300]">{tasks.length}</p>
        </Card>
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Completed</h2>
          <p className="text-3xl font-bold text-green-600">{completed}</p>
        </Card>
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Pending</h2>
          <p className="text-3xl font-bold text-red-500">{tasks.length - completed}</p>
        </Card>
      </div>

      {/* Add Task Form */}
      <Card className="mb-6 p-4 grid gap-3">
        <Input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Textarea
          placeholder="Description (optional)"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <Select value={priority} onChange={setPriority} className="w-32">
          <SelectItem value="High">High</SelectItem>
          <SelectItem value="Medium">Medium</SelectItem>
          <SelectItem value="Low">Low</SelectItem>
        </Select>
        <Button onClick={addTask} className="bg-[#D9B300] hover:bg-[#b89500] text-white">
          <PlusCircle className="mr-2 h-5 w-5" /> Add Task
        </Button>
      </Card>

      {/* Sorting & Priority Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div className="flex items-center gap-3 mb-3 md:mb-0">
          <ArrowDownUp className="w-5 h-5 text-[#D9B300]" />
          <Select value={sortBy} onChange={setSortBy}>
            <SelectItem value="created">Newest First</SelectItem>
            <SelectItem value="name">Name (A-Z)</SelectItem>
            <SelectItem value="priority">Priority</SelectItem>
          </Select>
        </div>
        <h2 className="font-semibold text-gray-700">Priority</h2>
      </div>

      {/* Tasks */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedTasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className={`p-4 ${getPriorityCardColor(task.priority)}`}>
              <div className="flex justify-between items-center mb-2">
                <h2 className={`font-semibold text-lg ${task.done ? "line-through text-gray-400" : "text-black"}`}>
                  {task.title}
                </h2>
                <Select
                  value={task.priority}
                  onChange={(val) => updatePriority(task.id, val)}
                  className="w-24"
                >
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </Select>
              </div>
              <p className={`text-sm ${task.done ? "line-through text-gray-400" : "text-gray-700"}`}>
                {task.desc}
              </p>
              <div className="flex justify-end mt-3">
                <Button
                  onClick={() => toggleDone(task.id)}
                  className={`${task.done ? "bg-green-600 hover:bg-green-700 text-white" : "bg-gray-200 hover:bg-gray-300 text-black"} text-sm px-3 py-1`}
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" />
                  {task.done ? "Done" : "Mark Done"}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
