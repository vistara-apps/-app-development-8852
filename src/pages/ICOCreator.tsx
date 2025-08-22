import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { InputText } from '../components/InputText';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { ICOFormData } from '../types';
import { Rocket, Calendar, Target, Globe, Twitter, MessageCircle } from 'lucide-react';

export function ICOCreator() {
  const [formData, setFormData] = useState<ICOFormData>({
    tokenId: '',
    startDate: '',
    endDate: '',
    fundraisingGoal: '',
    description: '',
    website: '',
    telegram: '',
    twitter: ''
  });
  const [isCreating, setIsCreating] = useState(false);
  const [created, setCreated] = useState(false);
  const { createSession } = usePaymentContext();

  const availableTokens = [
    { id: '1', name: 'DemoToken', symbol: 'DEMO' },
    { id: '2', name: 'TestCoin', symbol: 'TEST' },
  ];

  const handleInputChange = (field: keyof ICOFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreate = async () => {
    try {
      setIsCreating(true);
      
      await createSession('$10');
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('ICO Created:', formData);
      setCreated(true);
    } catch (error) {
      console.error('ICO creation failed:', error);
      alert('ICO creation failed. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  const isFormValid = formData.tokenId && formData.startDate && formData.endDate && 
                     formData.fundraisingGoal && formData.description;

  if (created) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card variant="elevated" className="text-center space-y-lg">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
              <Rocket className="text-white" size={32} />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-accent mb-md">ICO Campaign Created!</h2>
            <p className="text-zinc-400 mb-lg">
              Your ICO campaign has been successfully created and is ready to launch.
            </p>
            <div className="bg-bg p-md rounded-md">
              <p className="text-sm text-zinc-400 mb-1">Landing Page URL:</p>
              <p className="font-mono text-accent break-all">
                https://ico-factory.farcaster.xyz/campaign/{Math.random().toString(36).substr(2, 9)}
              </p>
            </div>
          </div>
          <div className="flex gap-md justify-center">
            <Button variant="primary">
              Share on Farcaster
            </Button>
            <Button variant="outline" onClick={() => setCreated(false)}>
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
        <h1 className="text-3xl font-bold mb-md">Launch Your ICO</h1>
        <p className="text-zinc-400">
          Create a professional ICO campaign with built-in Farcaster integration
        </p>
      </div>

      <Card>
        <div className="space-y-lg">
          <div className="flex items-center gap-md mb-lg">
            <Rocket className="text-accent" size={24} />
            <h2 className="text-xl font-semibold">Campaign Configuration</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">Select Token</label>
            <select
              className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.tokenId}
              onChange={(e) => handleInputChange('tokenId', e.target.value)}
            >
              <option value="">Choose a token...</option>
              {availableTokens.map(token => (
                <option key={token.id} value={token.id}>
                  {token.name} ({token.symbol})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <InputText
              label="Start Date"
              type="datetime-local"
              value={formData.startDate}
              onChange={(e) => handleInputChange('startDate', e.target.value)}
            />
            <InputText
              label="End Date"
              type="datetime-local"
              value={formData.endDate}
              onChange={(e) => handleInputChange('endDate', e.target.value)}
            />
          </div>

          <InputText
            label="Fundraising Goal (ETH)"
            placeholder="e.g., 100"
            value={formData.fundraisingGoal}
            onChange={(e) => handleInputChange('fundraisingGoal', e.target.value)}
            type="number"
          />

          <InputText
            label="Project Description"
            variant="textarea"
            placeholder="Describe your project, tokenomics, and use of funds..."
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
          />
        </div>
      </Card>

      <Card>
        <div className="space-y-lg">
          <div className="flex items-center gap-md mb-lg">
            <Globe className="text-accent" size={24} />
            <h2 className="text-xl font-semibold">Social Links (Optional)</h2>
          </div>

          <InputText
            label="Website"
            placeholder="https://yourproject.com"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div className="relative">
              <InputText
                label="Twitter"
                placeholder="@yourproject"
                value={formData.twitter}
                onChange={(e) => handleInputChange('twitter', e.target.value)}
              />
            </div>
            <div className="relative">
              <InputText
                label="Telegram"
                placeholder="@yourprojectchat"
                value={formData.telegram}
                onChange={(e) => handleInputChange('telegram', e.target.value)}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="text-lg font-semibold mb-md flex items-center gap-2">
          <Target className="text-accent" size={20} />
          What's Included
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm">Farcaster Frame Landing Page</span>
          </div>
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm">Real-time Analytics Dashboard</span>
          </div>
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm">Contribution Widget</span>
          </div>
          <div className="flex items-center gap-2 p-md bg-bg rounded-md">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm">Social Media Integration</span>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">ICO Setup Cost</h3>
            <p className="text-zinc-400">Includes landing page & analytics</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-accent">$10</p>
            <p className="text-sm text-zinc-400">One-time fee</p>
          </div>
        </div>
      </Card>

      <div className="flex justify-center">
        <Button
          variant="primary"
          onClick={handleCreate}
          disabled={!isFormValid || isCreating}
          className="px-xl py-md text-lg"
        >
          {isCreating ? 'Creating Campaign...' : 'Launch ICO Campaign'}
        </Button>
      </div>
    </div>
  );
}