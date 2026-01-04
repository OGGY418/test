import { usePrivy, useWallets, useCreateWallet } from '@privy-io/react-auth';
import { useEffect, useRef } from 'react';

// Define specific interfaces to replace 'any'
interface LinkedAccount {
  type: string;
  chainType?: string;
  address?: string;
}

interface PrivyWallet {
  address: string;
  chainType: string;
  walletClientType?: string;
}

export function useMovementWallet() {
  const { user, authenticated, ready } = usePrivy();
  const { wallets } = useWallets();
  const { createWallet } = useCreateWallet();
  const hasAttempted = useRef(false);

  useEffect(() => {
    // Prevent execution during SSR or before Privy is ready
    if (!ready || !authenticated || !user || hasAttempted.current) return;

    const checkAndCreate = async () => {
      // Use the LinkedAccount interface for type-safe checking
      const hasAptosWallet = (user.linkedAccounts as LinkedAccount[]).some(
        (acc) => acc.type === 'wallet' && acc.chainType === 'aptos'
      );

      if (!hasAptosWallet) {
        hasAttempted.current = true;
        console.log("Initializing Movement wallet...");
        try {
          await createWallet();
        } catch (err) {
          // Narrow the error type safely
          const message = err instanceof Error ? err.message : String(err);
          if (!message.includes("already has")) {
            console.error("Wallet creation error:", message);
          }
        }
      }
    };

    checkAndCreate();
  }, [ready, authenticated, user, createWallet]);

  // Early return to prevent calling find() on potentially uninitialized arrays
  if (!ready) {
    return { wallet: null, address: null, authenticated: false, ready: false };
  }

  // Cast wallets to our PrivyWallet interface for property access
  const movementWallet = (wallets as unknown as PrivyWallet[]).find(
    (w) => w.chainType === 'aptos'
  );

  return {
    wallet: movementWallet,
    address: movementWallet?.address,
    authenticated,
    ready,
  };
}   