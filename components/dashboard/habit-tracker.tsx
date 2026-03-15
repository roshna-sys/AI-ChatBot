"use client"

import { useTaskContext } from "@/contexts/task-context"
import { useState } from "react"

export default function HabitTracker() {
  const { habits, addHabit, updateHabit } = useTaskContext()
  const [newHabitName, setNewHabitName] = useState("")
  const [newHabitTarget, setNewHabitTarget] = useState(5)

  const handleAddHabit = () => {
    if (newHabitName.trim()) {
      addHabit({
        name: newHabitName,
        target: newHabitTarget,
        current: 0,
        streak: 0,
        category: "general",
      })
      setNewHabitName("")
      setNewHabitTarget(5)
    }
  }

  return (
    <div className="space-y-6">
      {/* Add Habit */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 font-medium text-foreground">Track New Habit</h3>
        <div className="flex gap-3 mb-3">
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Habit name (e.g., Exercise, Reading)..."
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            onKeyPress={(e) => e.key === "Enter" && handleAddHabit()}
          />
          <button
            onClick={handleAddHabit}
            className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground hover:opacity-90"
          >
            Add
          </button>
        </div>
      </div>

      {/* Habits List */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Active Habits</h3>
        {habits.length === 0 ? (
          <p className="text-sm text-muted-foreground">No habits tracked yet</p>
        ) : (
          <div className="space-y-4">
            {habits.map((habit) => (
              <div key={habit.id} className="rounded-lg bg-background p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="font-medium text-foreground">{habit.name}</h4>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-primary text-primary-foreground">
                    {habit.streak} day streak
                  </span>
                </div>
                <div className="mb-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold text-foreground">
                      {habit.current} / {habit.target}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${(habit.current / habit.target) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateHabit(habit.id, { current: Math.min(habit.current + 1, habit.target) })}
                    className="flex-1 rounded px-3 py-1 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90"
                  >
                    +1
                  </button>
                  <button
                    onClick={() => updateHabit(habit.id, { current: Math.max(habit.current - 1, 0) })}
                    className="flex-1 rounded px-3 py-1 text-sm font-medium bg-secondary text-secondary-foreground hover:opacity-90"
                  >
                    -1
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
