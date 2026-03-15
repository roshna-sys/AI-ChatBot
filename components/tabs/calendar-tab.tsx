"use client"

import { useState } from "react"
import { useTaskContext } from "@/contexts/task-context"

export default function CalendarTab() {
  const { tasks, habits, addTask, updateTask } = useTaskContext()
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState("")
  const [newTaskCategory, setNewTaskCategory] = useState<"morning" | "afternoon" | "evening">("morning")
  const [newTaskCognitiveLoad, setNewTaskCognitiveLoad] = useState<"light" | "medium" | "deep">("medium")

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay()

  const days = Array.from({ length: daysInMonth(selectedDate) }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDayOfMonth(selectedDate) })

  const isDateSelected = (day: number) => {
    const selected = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day)
    const today = new Date()
    return selected.toDateString() === today.toDateString()
  }

  const handleAddTaskFromCalendar = () => {
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle,
        description: "",
        timeBlock: "9:00 AM",
        priority: "medium",
        category: newTaskCategory,
        completed: false,
        estimatedTime: 30,
        subtasks: [],
        cognitiveLoad: newTaskCognitiveLoad,
      })
      setNewTaskTitle("")
      setShowTaskForm(false)
      setNewTaskCategory("morning")
      setNewTaskCognitiveLoad("medium")
    }
  }

  const today = new Date()
  const isToday = selectedDate.toDateString() === today.toDateString()
  const tasksForDate = isToday ? tasks : []

  return (
    <div className="min-h-[calc(100vh-80px)] p-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <div className="rounded-lg border border-border bg-card p-6 lg:col-span-1">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">
              {selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1))}
                className="rounded px-3 py-1 text-sm hover:bg-muted"
              >
                ←
              </button>
              <button
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1))}
                className="rounded px-3 py-1 text-sm hover:bg-muted"
              >
                →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center mb-3">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-xs font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {emptyDays.map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day))}
                className={`rounded-lg py-2 text-sm font-medium transition-colors ${
                  new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day).toDateString() ===
                  today.toDateString()
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-foreground hover:bg-muted"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks & Habits for Selected Date */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Tasks */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Tasks for {selectedDate.toLocaleDateString()}</h3>
              <button
                onClick={() => setShowTaskForm(!showTaskForm)}
                className="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-lg hover:opacity-90"
              >
                + Add Task
              </button>
            </div>

            {showTaskForm && (
              <div className="mb-4 space-y-3 rounded-lg bg-muted p-4">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Task title..."
                  className="w-full rounded border border-input bg-background px-3 py-2 text-foreground"
                  onKeyPress={(e) => e.key === "Enter" && handleAddTaskFromCalendar()}
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value as any)}
                    className="rounded border border-input bg-background px-2 py-1 text-sm"
                  >
                    <option value="morning">Morning</option>
                    <option value="afternoon">Afternoon</option>
                    <option value="evening">Evening</option>
                  </select>
                  <select
                    value={newTaskCognitiveLoad}
                    onChange={(e) => setNewTaskCognitiveLoad(e.target.value as any)}
                    className="rounded border border-input bg-background px-2 py-1 text-sm"
                  >
                    <option value="light">Light Load</option>
                    <option value="medium">Medium Load</option>
                    <option value="deep">Deep Focus</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleAddTaskFromCalendar}
                    className="flex-1 rounded bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => setShowTaskForm(false)}
                    className="flex-1 rounded border border-input bg-background px-3 py-2 text-sm font-medium hover:bg-muted"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {tasksForDate.length === 0 ? (
              <p className="text-sm text-muted-foreground">No tasks scheduled</p>
            ) : (
              <div className="space-y-2">
                {tasksForDate.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 rounded-lg bg-background p-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={(e) => updateTask(task.id, { completed: e.target.checked })}
                      className="h-4 w-4 rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.timeBlock}</p>
                    </div>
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
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Habits */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Tracked Habits</h3>
            {habits.length === 0 ? (
              <p className="text-sm text-muted-foreground">No habits tracked</p>
            ) : (
              <div className="space-y-3">
                {habits.map((habit) => (
                  <div key={habit.id} className="rounded-lg bg-background p-3">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-foreground">{habit.name}</p>
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-primary text-primary-foreground">
                        {habit.streak}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${(habit.current / habit.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
