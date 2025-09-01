import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

function App() {
  const [tasks, setTasks] = useState([
    { name: "Morning Workout", category: "Fitness" },
    { name: "Leetcode ", category: "Study" },
  ]);
  const [days, setDays] = useState(["Day 1", "Day 2", "Day 3"]);
  const [progress, setProgress] = useState({});
  const [newTask, setNewTask] = useState("");
  const [category, setCategory] = useState("Work");
  const [customCategory, setCustomCategory] = useState("");
  const [categories, setCategories] = useState(["Work", "Study", "Fitness"]);
  const [selectedDay, setSelectedDay] = useState("Day 1");


  // Handle checkbox change
  const toggleCheckbox = (day, task) => {
    const key = `${day}-${task}`;
    setProgress((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Add new task
  const addTask = () => {
    if (!newTask) return;
    setTasks([...tasks, { name: newTask, category }]);
    setNewTask("");
  };

  // Add new day
  const addDay = () => {
    const nextDayNumber = days.length + 1;
    setDays([...days, `Day ${nextDayNumber}`]);
  };

  // Add new category
  const addCategory = () => {
    if (!customCategory) return;
    setCategories([...categories, customCategory]);
    setCategory(customCategory);
    setCustomCategory("");
  };

  // Remove category
  const removeCategory = (cat) => {
    setCategories(categories.filter((c) => c !== cat));
    if (category === cat) setCategory(categories[0] || "");
  };

  // Pie chart data for selected day
  const getChartDataForDay = (day) => {
    let done = 0;
    let notDone = 0;
    tasks.forEach((t) => {
      const key = `${day}-${t.name}`;
      if (progress[key]) done++;
      else notDone++;
    });
    return [
      { name: "Done", value: done },
      { name: "Not Done", value: notDone },
    ];
  };

  const COLORS = ["#22c55e", "#f87171"];
  return (
     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-white p-4 md:p-6">

      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center">📋Daily Task </h1>

      {/* Add Task Section */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New Task"
          className="border p-2 rounded flex-1 bg-gray-800 text-white placeholder-gray-400"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded bg-gray-800 text-white">
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={addTask} className="bg-indigo-500 text-white px-4 py-2 rounded shadow w-full md:w-auto">
          ➕ Add Task
        </button>
      </div>

      {/* Add/Remove Category */}
      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <input
          type="text"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          placeholder="New Category"
          className="border p-2 rounded flex-1 bg-gray-800 text-white placeholder-gray-400"
        />
        <button onClick={addCategory} className="bg-indigo-500 text-white px-4 py-2 rounded shadow w-full md:w-auto">
          ➕ Add Category
        </button>
      </div>

      {/* Category List with Remove */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Categories:</h2>
        <ul className="flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <li key={i} className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-full">
              <span>{cat}</span>
              <button onClick={() => removeCategory(cat)} className="text-red-400 hover:text-red-600">✖</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Add Day Button */}
      <div className="mb-6 text-center">
        <button onClick={addDay} className="bg-indigo-500 text-white px-4 py-2 rounded shadow">
          ➕ Add Day
        </button>
      </div>

      {/* Matrix Table */}
      <div className="overflow-x-auto">
        <table className="border-collapse border border-gray-400 w-full shadow-xl rounded-2xl text-sm md:text-base">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="border p-2">Day / Task</th>
              {tasks.map((task, i) => (
                <th key={i} className="border p-2 whitespace-nowrap">{task.name}<br/><span className="text-xs">[{task.category}]</span></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, i) => (
              <tr key={i}>
                <td className="border p-2 font-semibold whitespace-nowrap">{day}</td>
                {tasks.map((task, j) => {
                  const key = `${day}-${task.name}`;
                  return (
                    <td key={j} className="border p-2 text-center">
                      <input
                        type="checkbox"
                        checked={progress[key] || false}
                        onChange={() => toggleCheckbox(day, task.name)}
                        className="w-5 h-5 cursor-pointer accent-green-500"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Progress Report Dropdown */}
      <div className="mt-6 text-center">
        <label className="mr-2 font-semibold">Progress Report:</label>
        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className="border p-2 rounded bg-gray-800 text-white"
        >
          {days.map((day, i) => (
            <option key={i} value={day}>{day}</option>
          ))}
        </select>
      </div>

      {/* Day-wise Chart */}
      <div className="mt-8 flex flex-col items-center w-full">
        <h2 className="text-lg md:text-xl font-bold mb-4 text-center">Progress for {selectedDay}</h2>
        <div className="w-full h-64 md:h-80">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={getChartDataForDay(selectedDay)}
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
                dataKey="value"
              >
                {getChartDataForDay(selectedDay).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
