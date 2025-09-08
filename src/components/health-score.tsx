
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { HealthBreakdown } from "@/lib/types";
import { Skeleton } from "./ui/skeleton";

const AnimatedCounter = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startValue = displayValue;
    const endValue = value;
    if (startValue === endValue) return;

    let startTime: number | null = null;
    const duration = 1000;

    const animationFrame = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const newDisplayValue = Math.floor(progress * (endValue - startValue) + startValue);
      setDisplayValue(newDisplayValue);
      if (progress < 1) {
        requestAnimationFrame(animationFrame);
      }
    };

    requestAnimationFrame(animationFrame);

  }, [value, displayValue]);

  return <>{displayValue}</>;
};

const ScoreStatus = ({ score }: { score: number }) => {
    if (score === 0) {
        return (
            <div className="text-center">
                <h3 className="text-xl font-bold">Awaiting Analysis</h3>
                <p className="text-sm text-muted-foreground">Complete the form and run the analysis to see your score.</p>
            </div>
        )
    }

    let statusText = "Excellent";
    let statusDescription = "Your proposal is well-structured and clear.";
    let statusClass = "text-accent";

    if (score < 50) {
        statusText = "Needs Work";
        statusDescription = "There are several areas that need improvement.";
        statusClass = "text-destructive";
    } else if (score < 80) {
        statusText = "Good";
        statusDescription = "Your proposal is solid, with some room for improvement.";
        statusClass = "text-primary";
    }

    return (
        <div className="text-center">
            <h3 className={cn("text-xl font-bold", statusClass)}>{statusText}</h3>
            <p className="text-sm text-muted-foreground">{statusDescription}</p>
        </div>
    )
}

const BreakdownItem = ({ label, value }: { label: string; value: number }) => (
    <div className="flex items-center">
      <span className="w-44 text-sm text-muted-foreground">{label}</span>
      <Progress value={value} className="flex-1 h-2" />
      <span className="w-10 text-right text-sm font-medium">{value}%</span>
    </div>
);


const BreakdownSkeleton = () => (
    <div className="flex items-center w-full">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-2 flex-1 mx-2" />
      <Skeleton className="h-4 w-10" />
    </div>
)


export function HealthScore({ score, breakdown, isLoading }: { score: number; breakdown: HealthBreakdown, isLoading?: boolean }) {
  const circumference = 2 * Math.PI * 52;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const progress = score / 100;
    const newOffset = circumference * (1 - progress);
    setOffset(newOffset);
  }, [score, circumference]);
  
  const scoreColor = score > 80 ? "text-accent" : score > 50 ? "text-primary" : score > 0 ? "text-destructive" : "text-muted-foreground";
  const ringColor = score > 80 ? "stroke-accent" : score > 50 ? "stroke-primary" : score > 0 ? "stroke-destructive" : "stroke-muted";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Proposal Health</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        {isLoading ? (
          <>
            <Skeleton className="relative h-32 w-32 rounded-full" />
            <div className="w-full text-center space-y-2">
                <Skeleton className="h-6 w-1/3 mx-auto" />
                <Skeleton className="h-4 w-2/3 mx-auto" />
            </div>
            <div className="w-full space-y-3 pt-4 border-t">
                <BreakdownSkeleton />
                <BreakdownSkeleton />
                <BreakdownSkeleton />
                <BreakdownSkeleton />
            </div>
          </>
        ) : (
          <>
            <div className="relative h-32 w-32">
              <svg className="h-full w-full -rotate-90 transform">
                <circle
                  className="stroke-muted"
                  strokeWidth="10"
                  stroke="currentColor"
                  fill="transparent"
                  r="52"
                  cx="64"
                  cy="64"
                />
                <circle
                  className={cn("transition-all duration-1000 ease-out", ringColor)}
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="52"
                  cx="64"
                  cy="64"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={cn("text-4xl font-bold", scoreColor)}>
                  <AnimatedCounter value={score} />
                </span>
              </div>
            </div>
            <ScoreStatus score={score} />
            <div className="w-full space-y-3 pt-4 border-t">
                <BreakdownItem label="Clarity" value={breakdown.clarity} />
                <BreakdownItem label="Milestones" value={breakdown.milestones} />
                <BreakdownItem label="Technical Completeness" value={breakdown.technicalCompleteness} />
                <BreakdownItem label="Alignment" value={breakdown.alignment} />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
