import { SocialLinks } from '@/components/molecules/social-links';

export function Footer() {
  return (
    <footer className="border-border bg-card/50 border-t backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <SocialLinks />

          {/* Copyright and Built With */}
          <div className="text-muted-foreground flex flex-col items-center gap-2 text-center text-sm md:items-end md:text-right">
            <p>{"©2025 Mike's Portfolio v2.0.3"}</p>
            <p>
              {'Built with '}
              <span className="text-primary">{"Mike's Love"}</span>
              {' and '}
              <span className="text-primary">{'GitHub Copilot'}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
