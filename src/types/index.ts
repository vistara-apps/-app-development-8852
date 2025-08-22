export interface User {
  userId: string;
  farcasterId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Token {
  tokenId: string;
  userId: string;
  name: string;
  symbol: string;
  totalSupply: string;
  contractAddress?: string;
  network: string;
  createdAt: Date;
}

export interface ICOCampaign {
  campaignId: string;
  userId: string;
  tokenId: string;
  startDate: Date;
  endDate: Date;
  fundraisingGoal: string;
  status: 'draft' | 'active' | 'ended' | 'cancelled';
  landingPageConfig: any;
  createdAt: Date;
}

export interface Contribution {
  contributionId: string;
  campaignId: string;
  userId: string;
  amount: string;
  currency: string;
  transactionHash: string;
  createdAt: Date;
}

export interface VestingSchedule {
  vestingId: string;
  tokenId: string;
  userId: string;
  totalAmount: string;
  releaseSchedule: any;
  createdAt: Date;
}

export interface TokenFormData {
  name: string;
  symbol: string;
  totalSupply: string;
  decimals: number;
  network: string;
}

export interface ICOFormData {
  tokenId: string;
  startDate: string;
  endDate: string;
  fundraisingGoal: string;
  description: string;
  website?: string;
  telegram?: string;
  twitter?: string;
}