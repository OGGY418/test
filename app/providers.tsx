'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import React, { useEffect, useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // We use a callback to ensure the state update is asynchronous 
    // and doesn't trigger the "cascading render" ESLint warning.
    const handle = window.requestAnimationFrame(() => {
      setIsClient(true);
    });
    
    return () => window.cancelAnimationFrame(handle);
  }, []);

  // During Server Rendering (SSR), we render a neutral container.
  // This prevents the server from generating HTML that conflicts with Privy's client-side DOM.
  if (!isClient) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ""}
      config={{
        loginMethods: ['google', 'discord', 'email'],
        appearance: {
          theme: 'light',
          accentColor: '#000000',
        },
        embeddedWallets: {
          ethereum: { createOnLogin: 'users-without-wallets' },
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}