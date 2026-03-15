"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

export interface Task {
  id: string
  title: string
  description: string
  timeBlock: string
  priority: "high" | "medium" | "low"
  category: "morning" | "afternoon" | "evening"
  completed: boolean
  estimatedTime: number
  subtasks: string[]
  cognitiveLoad: "light" | "medium" | "deep"
}

export interface Habit {
  id: string
  name: string
  target: number
  current: number
  streak: number
  category: string
}

export interface Reminder {
  id: string
  taskId: string
  time: string
  tone: "strict" | "friendly" | "minimalist" | "motivational" | "humorous"
  enabled: boolean
}

interface TaskContextType {
  tasks: Task[]
  habits: Habit[]
  reminders: Reminder[]
  reminderTone: "strict" | "friendly" | "minimalist" | "motivational" | "humorous"
  addTask: (task: Omit<Task, "id">) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  addHabit: (habit: Omit<Habit, "id">) => void
  updateHabit: (id: string, updates: Partial<Habit>) => void
  addReminder: (reminder: Omit<Reminder, "id">) => void
  updateReminder: (id: string, updates: Partial<Reminder>) => void
  deleteReminder: (id: string) => void
  setReminderTone: (tone: Reminder["tone"]) => void
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [habits, setHabits] = useState<Habit[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [reminderTone, setTaskReminderTone] = useState<Reminder["tone"]>("friendly")

  useEffect(() => {
    const savedTasks = localStorage.getItem("planner_tasks")
    const savedHabits = localStorage.getItem("planner_habits")
    const savedReminders = localStorage.getItem("planner_reminders")
    const savedTone = localStorage.getItem("planner_tone")

    if (savedTasks) setTasks(JSON.parse(savedTasks))
    if (savedHabits) setHabits(JSON.parse(savedHabits))
    if (savedReminders) setReminders(JSON.parse(savedReminders))
    if (savedTone) setTaskReminderTone(JSON.parse(savedTone))
  }, [])

  useEffect(() => {
    localStorage.setItem("planner_tasks", JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
    localStorage.setItem("planner_habits", JSON.stringify(habits))
  }, [habits])

  useEffect(() => {
    localStorage.setItem("planner_reminders", JSON.stringify(reminders))
  }, [reminders])

  useEffect(() => {
    localStorage.setItem("planner_tone", JSON.stringify(reminderTone))
  }, [reminderTone])

  const addTask = useCallback((task: Omit<Task, "id">) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now().toString() }])
  }, [])

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)))
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addHabit = useCallback((habit: Omit<Habit, "id">) => {
    setHabits((prev) => [...prev, { ...habit, id: Date.now().toString() }])
  }, [])

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, ...updates } : h)))
  }, [])

  const addReminder = useCallback((reminder: Omit<Reminder, "id">) => {
    setReminders((prev) => [...prev, { ...reminder, id: Date.now().toString() }])
  }, [])

  const updateReminder = useCallback((id: string, updates: Partial<Reminder>) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)))
  }, [])

  const deleteReminder = useCallback((id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id))
  }, [])

  const setReminderTone = useCallback((tone: Reminder["tone"]) => {
    setTaskReminderTone(tone)
  }, [])

  return (
    <TaskContext.Provider
      value={{
        tasks,
        habits,
        reminders,
        reminderTone,
        addTask,
        updateTask,
        deleteTask,
        addHabit,
        updateHabit,
        addReminder,
        updateReminder,
        deleteReminder,
        setReminderTone,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error("useTaskContext must be used within TaskProvider")
  }
  return context
}
