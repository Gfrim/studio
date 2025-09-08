import Link from 'next/link';
import { ProposeAILogo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <ProposeAILogo className="h-6 w-6" />
            <span className="font-bold sm:inline-block">DL AI Proposal Refinement Tool</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <Avatar>
            <AvatarImage src="https://picsum.photos/id/237/32/32" data-ai-hint="user avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
