"use client"

import { useState } from "react"
import { useTaskContext } from "@/contexts/task-context"

export default function TaskManager() {
  const { tasks, addTask, updateTask, deleteTask } = useTaskContext()
  const [newTaskTitle, setNewTaskTitle] = useState("")
  const [category, setCategory] = useState<"morning" | "afternoon" | "evening">("morning")
  const [cognitiveLoad, setCognitiveLoad] = useState<"light" | "medium" | "deep">("medium")
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium")
  const [timeBlock, setTimeBlock] = useState("9:00 AM")

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle,
        description: "",
        timeBlock,
        priority,
        category,
        completed: false,
        estimatedTime: 30,
        subtasks: [],
        cognitiveLoad,
      })
      setNewTaskTitle("")
      setTimeBlock("9:00 AM")
      setPriority("medium")
      setCognitiveLoad("medium")
    }
  }

  const groupedTasks = {
    morning: tasks.filter((t) => t.category === "morning"),
    afternoon: tasks.filter((t) => t.category === "afternoon"),
    evening: tasks.filter((t) => t.category === "evening"),
  }

  return (
    <div className="space-y-6">
      {/* Add Task */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-medium text-foreground">Add New Task</h3>
        <div className="space-y-3">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Task title..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={timeBlock}
              onChange={(e) => setTimeBlock(e.target.value)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="9:00 AM">9:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="3:00 PM">3:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
              <option value="6:00 PM">6:00 PM</option>
              <option value="7:00 PM">7:00 PM</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <select
              value={cognitiveLoad}
              onChange={(e) => setCognitiveLoad(e.target.value as any)}
              className="rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="light">Light Load</option>
              <option value="medium">Medium Load</option>
              <option value="deep">Deep Focus</option>
            </select>
          </div>
          <button
            onClick={handleAddTask}
            className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
          >
            Add Task
          </button>
        </div>
      </div>

      {/* Tasks by Category */}
      {(["morning", "afternoon", "evening"] as const).map((cat) => (
        <div key={cat} className="rounded-lg border border-border bg-card p-4">
          <h3 className="mb-3 text-lg font-semibold capitalize text-foreground">
            {cat === "morning" && "🌅"} {cat === "afternoon" && "🌤"} {cat === "evening" && "🌙"} {cat}
          </h3>
          <div className="space-y-2">
            {groupedTasks[cat].length === 0 ? (
              <p className="text-sm text-muted-foreground">No tasks yet</p>
            ) : (
              groupedTasks[cat].map((task) => (
                <div key={task.id} className="flex items-center gap-3 rounded-lg bg-background p-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={(e) => updateTask(task.id, { completed: e.target.checked })}
                    className="h-4 w-4 rounded"
                  />
                  <div className="flex-1">
                    <p
                      className={`font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                    >
                      {task.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{task.timeBlock}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      task.priority === "high"
                        ? "bg-destructive text-destructive-foreground"
                        : task.priority === "medium"
                          ? "bg-accent text-accent-foreground"
                          : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {task.priority}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded ${
                      task.cognitiveLoad === "deep"
                        ? "bg-orange-500 text-white"
                        : task.cognitiveLoad === "medium"
                          ? "bg-blue-500 text-white"
                          : "bg-green-500 text-white"
                    }`}
                  >
                    {task.cognitiveLoad}
                  </span>
                  <button onClick={() => deleteTask(task.id)} className="text-destructive hover:text-destructive/80">
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
