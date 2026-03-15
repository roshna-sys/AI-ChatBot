import type { Reminder } from "@/contexts/task-context"

const reminderMessages = {
  strict: {
    task: "Time to focus on: {task}. No distractions.",
    habit: "Habit check-in: {habit}. Keep your streak alive.",
    break: "Break time. Step away from work.",
  },
  friendly: {
    task: "Hey! Time to work on {task}. You got this!",
    habit: "Don't forget about {habit}! Let's keep the streak going.",
    break: "Time for a quick break. Take a breather!",
  },
  minimalist: {
    task: "{task} - Now",
    habit: "{habit}",
    break: "Break",
  },
  motivational: {
    task: "You're awesome! Time to tackle {task}. Let's go!",
    habit: "You're crushing it! {habit} is waiting for you.",
    break: "Recharge your energy with a well-deserved break!",
  },
  humorous: {
    task: "Plot twist: It's time for {task}. Ready?",
    habit: "{habit} won't complete itself, but neither will you procrastinate!",
    break: "Your brain called. It needs a vacation (from this task).",
  },
}

export function getReminderMessage(tone: Reminder["tone"], type: "task" | "habit" | "break", name: string): string {
  const message = reminderMessages[tone][type]
  return message.replace("{task}", name).replace("{habit}", name)
}

export function scheduleReminder(time: string, callback: () => void): NodeJS.Timeout {
  const [hours, minutes] = time.split(":").map(Number)
  const now = new Date()
  const reminderTime = new Date()
  reminderTime.setHours(hours, minutes, 0, 0)

  if (reminderTime <= now) {
    reminderTime.setDate(reminderTime.getDate() + 1)
  }

  const delay = reminderTime.getTime() - now.getTime()

  return setTimeout(callback, delay)
}

export function showNotification(title: string, options?: NotificationOptions) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, options)
  }
}

export function requestNotificationPermission() {
  if ("Notification" in window) {
    if (Notification.permission === "default") {
      Notification.requestPermission()
    }
  }
}
