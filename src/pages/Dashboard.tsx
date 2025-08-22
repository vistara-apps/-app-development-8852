import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Coins, Rocket, BarChart3, Clock, Plus, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const stats = {
    tokensCreated: 12,
    activeCampaigns: 3,
    totalRaised: '125.5 ETH',
    vestingSchedules: 8
  };

  const recentTokens = [
    { name: 'DemoToken', symbol: 'DEMO', address: '0x1234...5678' },
    { name: 'TestCoin', symbol: 'TEST', address: '0xabcd...efgh' },
  ];

  const activeCampaigns = [
    { name: 'DemoToken ICO', raised: '45.2 ETH', goal: '100 ETH', progress: 45 },
    { name: 'TestCoin Sale', raised: '80.3 ETH', goal: '150 ETH', progress: 54 },
  ];

  return (
    <div className="space-y-xl">
      <div className="text-center space-y-md">
        <h1 className="text-3xl font-bold text-text">
          Launch and manage your ICO in minutes
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          A no-code platform for creators to generate, deploy, and manage custom tokens and ICOs, 
          integrated seamlessly within the Farcaster ecosystem.
        </p>
        <div className="flex flex-wrap justify-center gap-md">
          <Link to="/create-token">
            <Button variant="primary" className="flex items-center gap-2">
              <Plus size={16} />
              Create Token
            </Button>
          </Link>
          <Link to="/create-ico">
            <Button variant="outline" className="flex items-center gap-2">
              <Rocket size={16} />
              Launch ICO
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Tokens Created</p>
              <p className="text-2xl font-bold text-accent">{stats.tokensCreated}</p>
            </div>
            <Coins className="text-accent" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Active Campaigns</p>
              <p className="text-2xl font-bold text-primary">{stats.activeCampaigns}</p>
            </div>
            <Rocket className="text-primary" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Raised</p>
              <p className="text-2xl font-bold text-accent">{stats.totalRaised}</p>
            </div>
            <TrendingUp className="text-accent" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Vesting Schedules</p>
              <p className="text-2xl font-bold text-text">{stats.vestingSchedules}</p>
            </div>
            <Clock className="text-text" size={24} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <Card>
          <h3 className="text-xl font-semibold mb-md flex items-center gap-2">
            <Coins size={20} />
            Recent Tokens
          </h3>
          <div className="space-y-md">
            {recentTokens.map((token, index) => (
              <div key={index} className="flex justify-between items-center p-md bg-bg rounded-md">
                <div>
                  <p className="font-medium">{token.name} ({token.symbol})</p>
                  <p className="text-sm text-zinc-400">{token.address}</p>
                </div>
                <Button variant="outline" className="text-xs">
                  View
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold mb-md flex items-center gap-2">
            <BarChart3 size={20} />
            Active Campaigns
          </h3>
          <div className="space-y-md">
            {activeCampaigns.map((campaign, index) => (
              <div key={index} className="p-md bg-bg rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium">{campaign.name}</p>
                  <span className="text-sm text-accent">{campaign.progress}%</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2 mb-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{ width: `${campaign.progress}%` }}
                  />
                </div>
                <p className="text-sm text-zinc-400">
                  {campaign.raised} / {campaign.goal}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-xl font-semibold mb-md">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          <Link to="/create-token" className="block">
            <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
              <Coins size={16} />
              Create Token
            </Button>
          </Link>
          <Link to="/create-ico" className="block">
            <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
              <Rocket size={16} />
              Launch ICO
            </Button>
          </Link>
          <Link to="/vesting" className="block">
            <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
              <Clock size={16} />
              Manage Vesting
            </Button>
          </Link>
          <Link to="/analytics" className="block">
            <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
              <BarChart3 size={16} />
              View Analytics
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}