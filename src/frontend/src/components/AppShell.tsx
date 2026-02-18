import { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  isLoading: boolean;
  loadError: boolean;
}

export function AppShell({ children, isLoading, loadError }: AppShellProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'shylaa-app';

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Top App Bar */}
      <header className="flex-shrink-0 border-b border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <ExternalLink className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">shylaa.ir</h1>
              {isLoading && (
                <p className="text-xs text-muted-foreground">Loading...</p>
              )}
              {loadError && (
                <p className="text-xs text-destructive">Connection issue</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Loading Progress Bar */}
        {isLoading && (
          <div className="h-1 bg-muted overflow-hidden">
            <div className="h-full bg-primary animate-pulse" style={{ width: '60%' }} />
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Footer */}
      <footer className="flex-shrink-0 border-t border-border bg-card">
        <div className="px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground">
            © {currentYear} • Built with{' '}
            <span className="text-destructive">♥</span> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
