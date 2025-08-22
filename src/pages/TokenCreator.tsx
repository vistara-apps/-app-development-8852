import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { InputText } from '../components/InputText';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { TokenFormData } from '../types';
import { Coins, Zap, Shield, Globe } from 'lucide-react';

export function TokenCreator() {
  const [formData, setFormData] = useState<TokenFormData>({
    name: '',
    symbol: '',
    totalSupply: '',
    decimals: 18,
    network: 'base'
  });
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployedAddress, setDeployedAddress] = useState<string | null>(null);
  const { createSession } = usePaymentContext();

  const handleInputChange = (field: keyof TokenFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDeploy = async () => {
    try {
      setIsDeploying(true);
      
      await createSession('$5');
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const mockAddress = `0x${Math.random().toString(16).substr(2, 40)}`;
      setDeployedAddress(mockAddress);
      
      console.log('Token deployed:', { ...formData, contractAddress: mockAddress });
    } catch (error) {
      console.error('Deployment failed:', error);
      alert('Deployment failed. Please try again.');
    } finally {
      setIsDeploying(false);
    }
  };

  const isFormValid = formData.name && formData.symbol && formData.totalSupply;

  if (deployedAddress) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card variant="elevated" className="text-center space-y-lg">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
              <Coins className="text-white" size={32} />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-accent mb-md">Token Deployed Successfully!</h2>
            <p className="text-zinc-400 mb-lg">
              Your {formData.name} ({formData.symbol}) token has been deployed to Base network.
            </p>
            <div className="bg-bg p-md rounded-md">
              <p className="text-sm text-zinc-400 mb-1">Contract Address:</p>
              <p className="font-mono text-accent break-all">{deployedAddress}</p>
            </div>
          </div>
          <div className="flex gap-md justify-center">
            <Button 
              variant="primary" 
              onClick={() => window.open(`https://basescan.org/address/${deployedAddress}`, '_blank')}
            >
              View on BaseScan
            </Button>
            <Button 
              variant="outline" 
              onClick={() => {
                setDeployedAddress(null);
                setFormData({
                  name: '',
                  symbol: '',
                  totalSupply: '',
                  decimals: 18,
                  network: 'base'
                });
              }}
            >
              Create Another
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-xl">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-md">Token Deployment Wizard</h1>
        <p className="text-zinc-400">
          Create and deploy your custom ERC-20 token on Base network in minutes
        </p>
      </div>

      <Card>
        <div className="space-y-lg">
          <div className="flex items-center gap-md mb-lg">
            <Coins className="text-accent" size={24} />
            <h2 className="text-xl font-semibold">Token Configuration</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <InputText
              label="Token Name"
              placeholder="e.g., My Awesome Token"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
            <InputText
              label="Token Symbol"
              placeholder="e.g., MAT"
              value={formData.symbol}
              onChange={(e) => handleInputChange('symbol', e.target.value.toUpperCase())}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <InputText
              label="Total Supply"
              placeholder="e.g., 1000000"
              value={formData.totalSupply}
              onChange={(e) => handleInputChange('totalSupply', e.target.value)}
              type="number"
            />
            <InputText
              label="Decimals"
              placeholder="18"
              value={formData.decimals.toString()}
              onChange={(e) => handleInputChange('decimals', parseInt(e.target.value) || 18)}
              type="number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Network</label>
            <select
              className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.network}
              onChange={(e) => handleInputChange('network', e.target.value)}
            >
              <option value="base">Base Network</option>
              <option value="ethereum">Ethereum (Coming Soon)</option>
              <option value="polygon">Polygon (Coming Soon)</option>
            </select>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold mb-md flex items-center gap-2">
          <Shield className="text-accent" size={20} />
          Security Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <Zap className="text-accent" size={16} />
            <span className="text-sm">Optimized Gas</span>
          </div>
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <Shield className="text-accent" size={16} />
            <span className="text-sm">Audited Code</span>
          </div>
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <Globe className="text-accent" size={16} />
            <span className="text-sm">Base Network</span>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Deployment Cost</h3>
            <p className="text-zinc-400">Basic ERC-20 token deployment</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-accent">$5</p>
            <p className="text-sm text-zinc-400">+ Gas fees</p>
          </div>
        </div>
      </Card>

      <div className="flex justify-center">
        <Button
          variant="primary"
          onClick={handleDeploy}
          disabled={!isFormValid || isDeploying}
          className="px-xl py-md text-lg"
        >
          {isDeploying ? 'Deploying...' : 'Deploy Token'}
        </Button>
      </div>
    </div>
  );
}