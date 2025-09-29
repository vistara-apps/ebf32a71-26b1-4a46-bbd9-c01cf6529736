import { http, createConfig } from 'wagmi';
import { base } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const config = createConfig({
  chains: [base],
  connectors: [
    injected(),
  ],
  transports: {
    [base.id]: http(),
  },
});

// Utility functions for wallet interactions
export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

export const getExplorerUrl = (txHash: string): string => {
  return `https://basescan.org/tx/${txHash}`;
};

export const getAddressExplorerUrl = (address: string): string => {
  return `https://basescan.org/address/${address}`;
};

// Contract deployment utilities (mock implementations)
export const deployContract = async (contractData: any): Promise<string> => {
  // In a real implementation, this would:
  // 1. Compile the contract
  // 2. Deploy to Base network
  // 3. Return transaction hash

  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockTxHash = '0x' + Math.random().toString(16).substring(2, 66);
      resolve(mockTxHash);
    }, 2000);
  });
};

export const signContract = async (contractId: string): Promise<string> => {
  // In a real implementation, this would:
  // 1. Create contract signature
  // 2. Submit to blockchain
  // 3. Return transaction hash

  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockTxHash = '0x' + Math.random().toString(16).substring(2, 66);
      resolve(mockTxHash);
    }, 1500);
  });
};

export const verifyContract = async (txHash: string): Promise<boolean> => {
  // In a real implementation, this would:
  // 1. Check transaction status on Base
  // 2. Verify contract deployment
  // 3. Return verification status

  // Mock implementation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 1000);
  });
};
