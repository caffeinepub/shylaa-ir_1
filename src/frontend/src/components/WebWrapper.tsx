import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, ExternalLink, AlertCircle } from 'lucide-react';

interface WebWrapperProps {
  url: string;
  onLoadStart?: () => void;
  onLoadComplete?: () => void;
  onLoadError?: () => void;
}

export function WebWrapper({ url, onLoadStart, onLoadComplete, onLoadError }: WebWrapperProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [showTimeout, setShowTimeout] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    onLoadStart?.();

    // Set a timeout to show helpful message if loading takes too long
    timeoutRef.current = setTimeout(() => {
      setShowTimeout(true);
    }, 8000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [onLoadStart]);

  const handleIframeLoad = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setShowTimeout(false);
    onLoadComplete?.();
    
    // Try to detect if we can navigate (may be restricted by browser)
    try {
      const iframe = iframeRef.current;
      if (iframe?.contentWindow) {
        // These may throw security errors for cross-origin iframes
        setCanGoBack(false);
        setCanGoForward(false);
      }
    } catch (e) {
      // Expected for cross-origin iframes
    }
  };

  const handleIframeError = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsBlocked(true);
    onLoadError?.();
  };

  const handleBack = () => {
    try {
      iframeRef.current?.contentWindow?.history.back();
    } catch (e) {
      console.warn('Navigation restricted by browser security');
    }
  };

  const handleForward = () => {
    try {
      iframeRef.current?.contentWindow?.history.forward();
    } catch (e) {
      console.warn('Navigation restricted by browser security');
    }
  };

  const handleReload = () => {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
      onLoadStart?.();
    }
  };

  const handleOpenInNewTab = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (isBlocked) {
    return (
      <div className="flex items-center justify-center h-full bg-muted/30">
        <div className="max-w-md mx-4 p-6 bg-card border border-border rounded-lg shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Cannot Embed Site
              </h2>
              <p className="text-sm text-muted-foreground">
                This website cannot be displayed within the app due to security restrictions.
              </p>
            </div>
          </div>
          <button
            onClick={handleOpenInNewTab}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Open in New Tab
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Navigation Controls */}
      <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-card border-b border-border">
        <button
          onClick={handleBack}
          disabled={!canGoBack}
          className="p-2 rounded-md hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="Go back"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <button
          onClick={handleForward}
          disabled={!canGoForward}
          className="p-2 rounded-md hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="Go forward"
        >
          <ArrowRight className="w-4 h-4 text-foreground" />
        </button>
        <button
          onClick={handleReload}
          className="p-2 rounded-md hover:bg-accent transition-colors"
          title="Reload"
        >
          <RotateCw className="w-4 h-4 text-foreground" />
        </button>
        <div className="flex-1" />
        <button
          onClick={handleOpenInNewTab}
          className="p-2 rounded-md hover:bg-accent transition-colors"
          title="Open in new tab"
        >
          <ExternalLink className="w-4 h-4 text-foreground" />
        </button>
      </div>

      {/* Timeout Message */}
      {showTimeout && (
        <div className="flex-shrink-0 px-4 py-2 bg-accent/50 border-b border-border">
          <p className="text-xs text-muted-foreground text-center">
            Taking longer than expected...{' '}
            <button
              onClick={handleOpenInNewTab}
              className="text-primary hover:underline font-medium"
            >
              Open in new tab
            </button>
          </p>
        </div>
      )}

      {/* Iframe Container */}
      <div className="flex-1 relative">
        <iframe
          ref={iframeRef}
          src={url}
          className="absolute inset-0 w-full h-full border-0"
          title="shylaa.ir"
          onLoad={handleIframeLoad}
          onError={handleIframeError}
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    </div>
  );
}
