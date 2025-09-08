"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BookMarked } from "lucide-react";

type GuidelinesDialogProps = {
  value: string;
  onSave: (value: string) => void;
};

export function GuidelinesDialog({ value, onSave }: GuidelinesDialogProps) {
  const [internalValue, setInternalValue] = useState(value);

  const handleSave = () => {
    onSave(internalValue);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <BookMarked className="mr-2 h-4 w-4" />
          Edit Guidelines
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Edit Challenge Guidelines</DialogTitle>
          <DialogDescription>
            Paste the RFP, challenge description, or funding guidelines here. This will be used by the AI to provide more accurate feedback on alignment.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            id="guidelines"
            value={internalValue}
            onChange={(e) => setInternalValue(e.target.value)}
            className="min-h-[300px]"
            placeholder="Paste the full guidelines here..."
          />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="button" onClick={handleSave}>
              Save
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
