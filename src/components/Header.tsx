import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Link, useLocation } from 'react-router-dom';
import { Coins, BarChart3, Clock, Layout } from 'lucide-react';

export function Header() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/create-token', label: 'Create Token', icon: Coins },
    { path: '/create-ico', label: 'Launch ICO', icon: Layout },
    { path: '/vesting', label: 'Vesting', icon: Clock },
  ];

  return (
    <header className="bg-surface border-b border-bg shadow-card">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-lg">
            <Link to="/" className="text-2xl font-bold text-accent">
              ICO Factory+
            </Link>
            <nav className="hidden md:flex space-x-md">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-2 px-md py-sm rounded-md transition-colors ${
                    location.pathname === path
                      ? 'bg-primary text-white'
                      : 'text-zinc-400 hover:text-text hover:bg-bg'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}