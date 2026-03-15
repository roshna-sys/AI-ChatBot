"use client"

import { useEffect, useState } from "react"
import { useTaskContext } from "@/contexts/task-context"
import {
  getReminderMessage,
  showNotification,
  requestNotificationPermission,
  scheduleReminder,
} from "./reminder-service"

export default function NotificationCenter() {
  const { tasks, habits, reminders, reminderTone } = useTaskContext()
  const [notifications, setNotifications] = useState<Array<{ id: string; message: string; type: string }>>([])
  const [timeoutIds, setTimeoutIds] = useState<NodeJS.Timeout[]>([])

  // Request notification permission on mount
  useEffect(() => {
    requestNotificationPermission()
  }, [])

  // Setup reminders whenever tasks, habits, or reminders change
  useEffect(() => {
    // Clear existing timeouts
    timeoutIds.forEach((id) => clearTimeout(id))

    const newTimeoutIds: NodeJS.Timeout[] = []

    reminders.forEach((reminder) => {
      if (!reminder.enabled) return

      const task = tasks.find((t) => t.id === reminder.taskId)
      if (!task) return

      const timeoutId = scheduleReminder(reminder.time, () => {
        const message = getReminderMessage(reminderTone, "task", task.title)

        // Add to notification center
        setNotifications((prev) => [...prev, { id: Date.now().toString(), message, type: "task" }])

        // Show browser notification
        showNotification("Task Reminder", {
          body: message,
          icon: "📋",
          tag: `task-${reminder.id}`,
        })

        // Auto-remove notification after 5 seconds
        setTimeout(() => {
          setNotifications((prev) => prev.filter((n) => n.id !== Date.now().toString()))
        }, 5000)
      })

      newTimeoutIds.push(timeoutId)
    })

    // Setup habit reminders for daily check-ins at 6 PM
    habits.forEach((habit) => {
      const timeoutId = scheduleReminder("18:00", () => {
        const message = getReminderMessage(reminderTone, "habit", habit.name)

        setNotifications((prev) => [...prev, { id: Date.now().toString(), message, type: "habit" }])

        showNotification("Habit Check-in", {
          body: message,
          icon: "🔥",
          tag: `habit-${habit.id}`,
        })
      })

      newTimeoutIds.push(timeoutId)
    })

    setTimeoutIds(newTimeoutIds)

    return () => {
      newTimeoutIds.forEach((id) => clearTimeout(id))
    }
  }, [tasks, habits, reminders, reminderTone])

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="rounded-lg border border-border bg-card p-4 shadow-lg animate-in slide-in-from-bottom-4"
        >
          <p className="text-sm font-medium text-foreground">{notification.message}</p>
        </div>
      ))}
    </div>
  )
}
