"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { AIFeedback } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export function AIFeedbackPanel({ feedback, isLoading }: { feedback: AIFeedback[], isLoading: boolean }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>AI Feedback</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <ScrollArea className="flex-1 pr-4 -mr-4 h-[28rem] md:h-[calc(100vh-28rem)]">
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                </div>
              ))
            ) : (
              feedback.map((item) => (
                <div key={item.id} className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
