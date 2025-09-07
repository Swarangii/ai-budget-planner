import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import CategoryManager from './components/CategoryManager';
import AuthForm from './components/AuthForm';
import NotificationCenter from './components/NotificationCenter';
import ThemeToggle from './components/ThemeToggle';
import ArexoChat from './components/ArexoChat';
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
  const { user, logout } = useAuth();
  
  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard', color: 'text-emerald-600' },
    { path: '/add-transaction', icon: PlusCircle, label: 'Add Transaction', color: 'text-blue-600' },
    { path: '/categories', icon: Settings, label: 'Categories', color: 'text-purple-600' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-r border-slate-200 dark:border-slate-700 min-h-screen flex flex-col">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-xl flex items-center justify-center">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">Budget Planner</h1>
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
                      ? 'bg-white dark:bg-slate-700 shadow-md border border-slate-200 dark:border-slate-600' 
                      : 'hover:bg-white/50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? item.color : 'text-slate-600 dark:text-slate-400'}`} />
                  <span className={isActive ? 'text-slate-800 dark:text-white font-medium' : 'text-slate-600 dark:text-slate-400'}>
                    {item.label}
                  </span>
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Profile Section */}
      <div className="mt-auto p-6">
        <div className="border-t border-slate-200 dark:border-slate-600 pt-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-blue-500 text-white font-medium">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user?.email}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 hover:bg-slate-200 dark:hover:bg-slate-600">
                  <User className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 mb-2">
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600 dark:text-red-400">
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          {/* Quick Logout Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={logout}
            className="w-full mt-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

const Layout = ({ children }) => {
  const { logout } = useAuth();
  
  return (
    <div className="flex bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-200">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header with Theme Toggle, Notifications, and Logout */}
          <div className="flex items-center justify-end gap-4 mb-8 sticky top-0 z-40 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm py-4 -mt-4">
            <NotificationCenter />
            <ThemeToggle />
            <Button 
              variant="outline" 
              size="sm" 
              onClick={logout}
              className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-950/20 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-1" />
              Logout
            </Button>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

const AppContent = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4 mx-auto animate-pulse">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-transaction" element={<TransactionForm />} />
        <Route path="/categories" element={<CategoryManager />} />
      </Routes>
      <ArexoChat />
    </Layout>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="App">
          <BrowserRouter>
            <AppContent />
          </BrowserRouter>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;