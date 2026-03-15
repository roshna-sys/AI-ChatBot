"use client"

import { useState } from "react"
import { useTaskContext } from "@/contexts/task-context"

export default function ReminderSettings() {
  const { tasks, reminders, reminderTone, setReminderTone, addReminder, updateReminder, deleteReminder } =
    useTaskContext()
  const [selectedTaskId, setSelectedTaskId] = useState(tasks[0]?.id || "")
  const [reminderTime, setReminderTime] = useState("09:00")

  const handleAddReminder = () => {
    if (selectedTaskId && reminderTime) {
      addReminder({
        taskId: selectedTaskId,
        time: reminderTime,
        tone: reminderTone,
        enabled: true,
      })
      setReminderTime("09:00")
    }
  }

  const taskReminders = reminders.filter((r) => r.taskId === selectedTaskId)

  return (
    <div className="space-y-6">
      {/* Reminder Tone Selection */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-medium text-foreground">Reminder Tone</h3>
        <p className="mb-3 text-sm text-muted-foreground">Choose how you'd like to be reminded</p>
        <div className="grid gap-2 md:grid-cols-2">
          {["strict", "friendly", "minimalist", "motivational", "humorous"].map((tone) => (
            <button
              key={tone}
              onClick={() => setReminderTone(tone as any)}
              className={`rounded-lg px-4 py-3 text-left font-medium transition-colors ${
                reminderTone === tone
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-muted"
              }`}
            >
              <p className="capitalize">{tone}</p>
              <p className="text-xs opacity-75 mt-1">
                {tone === "strict" && "Direct and no-nonsense"}
                {tone === "friendly" && "Warm and encouraging"}
                {tone === "minimalist" && "Short and simple"}
                {tone === "motivational" && "Inspiring and uplifting"}
                {tone === "humorous" && "Fun and witty"}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Add Reminder */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-medium text-foreground">Add Task Reminder</h3>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Task</label>
            <select
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {tasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Reminder Time</label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            onClick={handleAddReminder}
            className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
          >
            Add Reminder
          </button>
        </div>
      </div>

      {/* Active Reminders */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-medium text-foreground">Active Reminders</h3>
        {reminders.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reminders set yet</p>
        ) : (
          <div className="space-y-2">
            {reminders.map((reminder) => {
              const task = tasks.find((t) => t.id === reminder.taskId)
              return (
                <div key={reminder.id} className="flex items-center gap-3 rounded-lg bg-background p-3">
                  <input
                    type="checkbox"
                    checked={reminder.enabled}
                    onChange={(e) => updateReminder(reminder.id, { enabled: e.target.checked })}
                    className="h-4 w-4 rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{task?.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {reminder.time} - {reminder.tone} tone
                    </p>
                  </div>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="text-destructive hover:text-destructive/80"
                  >
                    ×
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
