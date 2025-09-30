"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ThemeToggle } from "@/components/theme-toggle";
import { Apple, HeartPulse, Hospital } from "lucide-react";

export function SettingsClient() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl">Settings</h1>
        <p className="text-lg text-muted-foreground">
          Customize your HerbAura experience.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Display & Accessibility</CardTitle>
          <CardDescription>Adjust the look and feel of the app.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode" className="text-base">Theme</Label>
              <p className="text-sm text-muted-foreground">
                Choose between light, dark, or system default theme.
              </p>
            </div>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
                <Label htmlFor="language" className="text-base">Language</Label>
                <p className="text-sm text-muted-foreground">
                    Select your preferred language for the app.
                </p>
            </div>
            <Select defaultValue="en">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                <SelectItem value="es" disabled>Español (Coming Soon)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Integrations & Sync</CardTitle>
          <CardDescription>Connect your health data from other services.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-4">
              <Apple className="h-6 w-6" />
              <div className="space-y-0.5">
                <Label htmlFor="apple-health" className="text-base">Apple Health</Label>
                <p className="text-sm text-muted-foreground">
                  Sync your activity and sleep data.
                </p>
              </div>
            </div>
            <Switch id="apple-health" />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
             <div className="flex items-center gap-4">
              <HeartPulse className="h-6 w-6" />
              <div className="space-y-0.5">
                <Label htmlFor="fitbit" className="text-base">Fitbit</Label>
                <p className="text-sm text-muted-foreground">
                  Connect your Fitbit account for steps and heart rate.
                </p>
              </div>
            </div>
            <Switch id="fitbit" />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Secure Data</CardTitle>
          <CardDescription>Manage your health records securely.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-4">
                <Hospital className="h-6 w-6" />
                <div className="space-y-0.5">
                    <Label className="text-base">EHR Integration</Label>
                    <p className="text-sm text-muted-foreground">
                        Connect to your provider to sync patient reports securely.
                    </p>
                </div>
            </div>
            <Button variant="secondary">Connect</Button>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
