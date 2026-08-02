import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className={cn("flex min-h-screen items-center justify-center bg-background p-6")}> 
      <Card className="w-full max-w-3xl border-border/60 bg-card text-card-foreground shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Ghost AI UI primitives</CardTitle>
          <CardDescription>
            A dark-themed surface showing the new shadcn/ui building blocks.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary action</Button>
            <Dialog>
              <DialogTrigger>
                <Button variant="outline">Open dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog example</DialogTitle>
                  <DialogDescription>
                    This confirms the dialog primitive is available and styled correctly.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-3 pt-4">
              <Input placeholder="Enter a prompt" />
              <Textarea placeholder="Write a response template" />
            </TabsContent>
            <TabsContent value="details" className="pt-4">
              <ScrollArea className="h-28 rounded-md border border-border/60 p-3">
                <p className="text-sm text-muted-foreground">
                  These components inherit the existing design tokens from the global theme,
                  so the surface stays consistent in dark mode without falling back to light
                  defaults.
                </p>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
}
