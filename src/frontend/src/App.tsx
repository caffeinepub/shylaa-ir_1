import { AppShell } from './components/AppShell';
import { WebWrapper } from './components/WebWrapper';
import { useState } from 'react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  return (
    <AppShell 
      isLoading={isLoading} 
      loadError={loadError}
    >
      <WebWrapper 
        url="https://shylaa.ir"
        onLoadStart={() => {
          setIsLoading(true);
          setLoadError(false);
        }}
        onLoadComplete={() => setIsLoading(false)}
        onLoadError={() => {
          setIsLoading(false);
          setLoadError(true);
        }}
      />
    </AppShell>
  );
}

export default App;
