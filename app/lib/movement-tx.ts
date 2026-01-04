import {
    AccountAuthenticatorEd25519,
    Ed25519PublicKey,
    Ed25519Signature,
    generateSigningMessageForTransaction,
    Aptos,
    AptosConfig,
    Network,
  } from '@aptos-labs/ts-sdk';
  
  // Define the exact type expected by the Privy signRawHash function
  export type SignRawHashFunction = (params: {
    address: string;
    chainType: 'aptos';
    hash: `0x${string}`;
  }) => Promise<{ signature: string }>;
  
  const aptosConfig = new AptosConfig({
    network: Network.CUSTOM,
    fullnode: "https://testnet.movementnetwork.xyz/v1",
  });
  export const aptos = new Aptos(aptosConfig);
  
  export const CONTRACT_ADDRESS = '0x88d5bf2a5368c3cf3283e952e70e510cb8ce6318cfd587f1164e549827c87596';
  
  export const submitBountyOnChain = async (
    walletAddress: string,
    publicKeyHex: string,
    signRawHash: SignRawHashFunction // Corrected type here
  ) => {
    const rawTxn = await aptos.transaction.build.simple({
      sender: walletAddress,
      data: {
        function: `${CONTRACT_ADDRESS}::counter::add_counter`,
        typeArguments: [],
        functionArguments: [1],
      },
    });
  
    const message = generateSigningMessageForTransaction(rawTxn);
    
    // Use Buffer or Uint8Array to generate hex safely
    const hexHash = `0x${Buffer.from(message).toString('hex')}` as `0x${string}`;
  
    const { signature: rawSignature } = await signRawHash({
      address: walletAddress,
      chainType: 'aptos',
      hash: hexHash,
    });
  
    let cleanPublicKey = publicKeyHex.startsWith('0x') ? publicKeyHex.slice(2) : publicKeyHex;
    if (cleanPublicKey.length === 66) cleanPublicKey = cleanPublicKey.slice(2);
  
    const authenticator = new AccountAuthenticatorEd25519(
      new Ed25519PublicKey(cleanPublicKey),
      new Ed25519Signature(rawSignature.startsWith('0x') ? rawSignature.slice(2) : rawSignature)
    );
  
    const committed = await aptos.transaction.submit.simple({
      transaction: rawTxn,
      senderAuthenticator: authenticator,
    });
  
    return committed.hash;
  };