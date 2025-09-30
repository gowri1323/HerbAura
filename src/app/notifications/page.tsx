import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Calendar, Sparkles } from "lucide-react";
import { getDailyAyurvedicTip } from "./actions";

const notifications = [
  {
    title: "Lunch Time Reminder",
    description: "It's 1 PM. Time for a balanced, mindful lunch.",
    time: "2h ago",
  },
  {
    title: "Seasonal Tip: Summer",
    description: "Stay hydrated with cooling drinks like coconut water.",
    time: "8h ago",
  },
  {
    title: "Evening Routine",
    description: "Time to wind down. Try a short meditation session.",
    time: "Yesterday",
  },
];

export default async function NotificationsPage() {
  let dailyTip = "Could not fetch daily tip. Please try again later.";
  try {
    const tipResult = await getDailyAyurvedicTip({
      userPrakriti: "Pitta-Kapha",
      currentSeason: "Summer",
    });
    dailyTip = tipResult.tip;
  } catch (error) {
    console.error("Failed to fetch daily tip:", error);
  }

  return (
    <div className="space-y-8">
      <Card className="shadow-lg bg-gradient-to-r from-primary/20 to-accent/20">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl md:text-3xl">
            <Sparkles className="h-8 w-8 text-primary" /> AI Tip of the Day
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xl font-body">
            &ldquo;{dailyTip}&rdquo;
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl md:text-3xl">Notification Center</CardTitle>
            <CardDescription>
              Your recent alerts and reminders.
            </CardDescription>
          </div>
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Custom
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-lg border p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{notification.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {notification.description}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">{notification.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
