import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Flame, Shield, Share2 } from "lucide-react";
import { MandalaIcon } from "@/components/icons";

const leaderboardData = [
  { rank: 1, name: "Anjali S.", xp: 5820, avatarId: "user-avatar-1" },
  { rank: 2, name: "You", xp: 5500, avatarId: "user-avatar-2" },
  { rank: 3, name: "Rohan K.", xp: 5100, avatarId: "user-avatar-3" },
  { rank: 4, name: "Priya M.", xp: 4850, avatarId: "" },
  { rank: 5, name: "Vikram R.", xp: 4500, avatarId: "" },
];

const badges = [
    { name: "First Recipe", icon: MandalaIcon, hint: "mandala art" },
    { name: "7-Day Streak", icon: Flame, hint: "flame icon" },
    { name: "Kapha Detox", icon: Shield, hint: "shield award" },
    { name: "Community Helper", icon: MandalaIcon, hint: "star badge" }
]

export default function RewardsPage() {
    const badgeImage = PlaceHolderImages.find(p => p.id === 'badge-placeholder');
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl">Your Progress</h1>
        <p className="text-lg text-muted-foreground">
          Stay motivated on your wellness journey.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Consistency Streak</CardTitle>
            <Flame className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold">14</div>
            <p className="text-xs text-muted-foreground">days of consistent practice</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Experience Points</CardTitle>
            <MandalaIcon className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold">5,500 XP</div>
            <p className="text-xs text-muted-foreground">Next Level: 6,000 XP</p>
            <Progress value={75} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Next Challenge</CardTitle>
          </CardHeader>
          <CardContent>
             <h3 className="text-xl font-semibold">7-Day Kapha Diet Detox</h3>
             <p className="text-xs text-muted-foreground mb-4">Starts in 3 days</p>
             <Button>Join Now</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline text-2xl md:text-3xl">Community Leaderboard</CardTitle>
                        <CardDescription>See how you stack up against others.</CardDescription>
                    </div>
                    <Button variant="ghost" size="icon">
                        <Share2/>
                        <span className="sr-only">Share</span>
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead className="text-right">XP</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {leaderboardData.map((user) => {
                                const avatar = PlaceHolderImages.find(p => p.id === user.avatarId);
                                return (
                                <TableRow key={user.rank} className={user.name === 'You' ? 'bg-primary/10' : ''}>
                                    <TableCell className="font-bold text-lg">{user.rank}</TableCell>
                                    <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            {avatar && <AvatarImage src={avatar.imageUrl} alt={user.name} data-ai-hint={avatar.imageHint} />}
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="font-medium">{user.name}</span>
                                    </div>
                                    </TableCell>
                                    <TableCell className="text-right font-mono">{user.xp.toLocaleString()}</TableCell>
                                </TableRow>
                            )})}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl md:text-3xl">Badges Earned</CardTitle>
                    <CardDescription>Celebrate your achievements!</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                    {badges.map((badge, i) => {
                       const Icon = badge.icon;
                       return (
                        <div key={badge.name} className="flex flex-col items-center text-center gap-2">
                            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                                {badgeImage && i === 0 ? (
                                     <Image src={badgeImage.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full" data-ai-hint={badge.hint}/>
                                ) : (
                                    <Icon className="h-12 w-12 text-primary" />
                                )}
                            </div>
                            <p className="text-sm font-medium">{badge.name}</p>
                        </div>
                    )})}
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
