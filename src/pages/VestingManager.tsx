import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { InputText } from '../components/InputText';
import { Clock, Plus, Users, Calendar, TrendingUp } from 'lucide-react';

interface VestingSchedule {
  id: string;
  tokenName: string;
  beneficiary: string;
  totalAmount: string;
  vestedAmount: string;
  nextVesting: string;
  status: 'active' | 'completed' | 'pending';
}

export function VestingManager() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    tokenId: '',
    beneficiary: '',
    totalAmount: '',
    cliff: '',
    duration: '',
    interval: 'monthly'
  });

  const vestingSchedules: VestingSchedule[] = [
    {
      id: '1',
      tokenName: 'DemoToken',
      beneficiary: '0x1234...5678',
      totalAmount: '10,000',
      vestedAmount: '2,500',
      nextVesting: '2024-02-15',
      status: 'active'
    },
    {
      id: '2',
      tokenName: 'TestCoin', 
      beneficiary: '0xabcd...efgh',
      totalAmount: '50,000',
      vestedAmount: '50,000',
      nextVesting: 'Completed',
      status: 'completed'
    }
  ];

  const handleCreateVesting = () => {
    console.log('Creating vesting schedule:', formData);
    setShowCreateForm(false);
    setFormData({
      tokenId: '',
      beneficiary: '',
      totalAmount: '',
      cliff: '',
      duration: '',
      interval: 'monthly'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent';
      case 'completed': return 'text-zinc-400';
      case 'pending': return 'text-primary';
      default: return 'text-text';
    }
  };

  return (
    <div className="space-y-xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-md">Vesting Manager</h1>
          <p className="text-zinc-400">
            Manage automated token vesting schedules for team members and investors
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="flex items-center gap-2"
        >
          <Plus size={16} />
          Create Schedule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Active Schedules</p>
              <p className="text-2xl font-bold text-accent">8</p>
            </div>
            <Clock className="text-accent" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Total Beneficiaries</p>
              <p className="text-2xl font-bold text-primary">15</p>
            </div>
            <Users className="text-primary" size={24} />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Tokens Vested</p>
              <p className="text-2xl font-bold text-text">125,000</p>
            </div>
            <TrendingUp className="text-text" size={24} />
          </div>
        </Card>
      </div>

      {showCreateForm && (
        <Card variant="elevated">
          <div className="space-y-lg">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Plus className="text-accent" size={20} />
              Create Vesting Schedule
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div>
                <label className="block text-sm font-medium text-text mb-2">Select Token</label>
                <select
                  className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
                  value={formData.tokenId}
                  onChange={(e) => setFormData(prev => ({ ...prev, tokenId: e.target.value }))}
                >
                  <option value="">Choose a token...</option>
                  <option value="1">DemoToken (DEMO)</option>
                  <option value="2">TestCoin (TEST)</option>
                </select>
              </div>
              <InputText
                label="Beneficiary Address"
                placeholder="0x..."
                value={formData.beneficiary}
                onChange={(e) => setFormData(prev => ({ ...prev, beneficiary: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <InputText
                label="Total Amount"
                placeholder="10000"
                value={formData.totalAmount}
                onChange={(e) => setFormData(prev => ({ ...prev, totalAmount: e.target.value }))}
                type="number"
              />
              <InputText
                label="Cliff Period (months)"
                placeholder="6"
                value={formData.cliff}
                onChange={(e) => setFormData(prev => ({ ...prev, cliff: e.target.value }))}
                type="number"
              />
              <InputText
                label="Vesting Duration (months)"
                placeholder="24"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                type="number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">Vesting Interval</label>
              <select
                className="w-full bg-bg border border-surface rounded-md px-md py-sm text-text focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.interval}
                onChange={(e) => setFormData(prev => ({ ...prev, interval: e.target.value }))}
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>

            <div className="flex gap-md">
              <Button variant="primary" onClick={handleCreateVesting}>
                Create Vesting Schedule
              </Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="text-xl font-semibold mb-lg flex items-center gap-2">
          <Calendar className="text-accent" size={20} />
          Active Vesting Schedules
        </h3>
        
        <div className="space-y-md">
          {vestingSchedules.map((schedule) => (
            <div key={schedule.id} className="bg-bg p-lg rounded-md">
              <div className="flex justify-between items-start mb-md">
                <div>
                  <h4 className="font-semibold text-text">{schedule.tokenName}</h4>
                  <p className="text-sm text-zinc-400">Beneficiary: {schedule.beneficiary}</p>
                </div>
                <span className={`text-sm font-medium ${getStatusColor(schedule.status)}`}>
                  {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-md">
                <div>
                  <p className="text-xs text-zinc-400">Total Amount</p>
                  <p className="font-medium">{schedule.totalAmount}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Vested Amount</p>
                  <p className="font-medium text-accent">{schedule.vestedAmount}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-400">Next Vesting</p>
                  <p className="font-medium">{schedule.nextVesting}</p>
                </div>
              </div>
              
              {schedule.status === 'active' && (
                <div className="w-full bg-surface rounded-full h-2 mb-md">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-300"
                    style={{ 
                      width: `${(parseInt(schedule.vestedAmount.replace(',', '')) / 
                                parseInt(schedule.totalAmount.replace(',', ''))) * 100}%` 
                    }}
                  />
                </div>
              )}
              
              <div className="flex gap-md">
                <Button variant="outline" className="text-xs">
                  View Details
                </Button>
                {schedule.status === 'active' && (
                  <Button variant="secondary" className="text-xs">
                    Release Tokens
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}