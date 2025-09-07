import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import CategoryManager from './components/CategoryManager';
import AuthForm from './components/AuthForm';
import NotificationCenter from './components/NotificationCenter';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from './components/ui/dropdown-menu';
import { Wallet, PlusCircle, Settings, BarChart3, Home, LogOut, User } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard', color: 'text-emerald-600' },
    { path: '/add-transaction', icon: PlusCircle, label: 'Add Transaction', color: 'text-blue-600' },
    { path: '/categories', icon: Settings, label: 'Categories', color: 'text-purple-600' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-slate-50 to-slate-100 border-r border-slate-200 min-h-screen p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center">
          <Wallet className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold text-slate-800">Budget Planner</h1>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link key={item.path} to={item.path}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 h-12 transition-all duration-200 hover:scale-105 ${
                  isActive 
                    ? 'bg-white shadow-md border border-slate-200' 
                    : 'hover:bg-white/50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? item.color : 'text-slate-600'}`} />
                <span className={isActive ? 'text-slate-800 font-medium' : 'text-slate-600'}>
                  {item.label}
                </span>
              </Button>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

const Layout = ({ children }) => {
  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-transaction" element={<TransactionForm />} />
            <Route path="/categories" element={<CategoryManager />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;