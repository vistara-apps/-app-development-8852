import React from 'react';
import { Card } from '../components/Card';
import { TrendingUp, Users, DollarSign, Target, Calendar, Globe } from 'lucide-react';

export function Analytics() {
  const campaigns = [
    {
      name: 'DemoToken ICO',
      raised: '45.2 ETH',
      goal: '100 ETH',
      progress: 45,
      contributors: 127,
      status: 'active'
    },
    {
      name: 'TestCoin Sale',
      raised: '80.3 ETH',
      goal: '150 ETH',
      progress: 54,
      contributors: 203,
      status: 'active'
    },
    {
      name: 'AlphaCoin Launch',
      raised: '200 ETH',
      goal: '200 ETH',
      progress: 100,
      contributors: 456,
      status: 'completed'
    }
  ];

  return (
    <div className="space-y-xl">
      <div>
        <h1 className="text-3xl font-bold mb-md">Analytics Dashboard</h1>
        <p className="text-zinc-400">
          Real-time insights into your ICO campaigns and token performance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Raised</p>
              <p className="text-2xl font-bold text-accent">325.5 ETH</p>
              <p className="text-xs text-zinc-400">+12.5% this week</p>
            </div>
            <DollarSign className="text-accent" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Contributors</p>
              <p className="text-2xl font-bold text-primary">786</p>
              <p className="text-xs text-zinc-400">+8.3% this week</p>
            </div>
            <Users className="text-primary" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Active Campaigns</p>
              <p className="text-2xl font-bold text-text">2</p>
              <p className="text-xs text-zinc-400">3 completed</p>
            </div>
            <Target className="text-text" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Avg. Contribution</p>
              <p className="text-2xl font-bold text-accent">0.41 ETH</p>
              <p className="text-xs text-zinc-400">+5.2% this week</p>
            </div>
            <TrendingUp className="text-accent" size={24} />
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-xl font-semibold mb-lg flex items-center gap-2">
          <Calendar className="text-accent" size={20} />
          Campaign Performance
        </h3>
        
        <div className="space-y-md">
          {campaigns.map((campaign, index) => (
            <div key={index} className="bg-bg p-lg rounded-md">
              <div className="flex justify-between items-start mb-md">
                <div>
                  <h4 className="font-semibold text-text">{campaign.name}</h4>
                  <p className="text-sm text-zinc-400">{campaign.contributors} contributors</p>
                </div>
                <span className={`text-sm font-medium px-2 py-1 rounded-md ${
                  campaign.status === 'active' 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-zinc-600/20 text-zinc-400'
                }`}>
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-md">
                <div>
                  <p className="text-xs text-zinc-400">Raised</p>
                  <p className="font-medium text-accent">{campaign.raised}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Goal</p>
                  <p className="font-medium">{campaign.goal}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Progress</p>
                  <p className="font-medium">{campaign.progress}%</p>
                </div>
              </div>
              
              <div className="w-full bg-surface rounded-full h-2 mb-md">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${campaign.progress}%` }}
                />
              </div>
              
              <div className="flex gap-md">
                <button className="flex items-center gap-1 text-sm text-primary hover:text-primary/80">
                  <Globe size={14} />
                  View Landing Page
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}