import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wallet, CheckCircle, TrendingUp, User, CreditCard, LogOut, ChevronRight, Landmark, Bell } from 'lucide-react';
import { NavigationProvider, useDelayedNavigation } from './components/NavigationProvider';
import { Button } from './components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { LoadingOverlay } from './components/LoadingOverlay';
import { Toaster, toast } from 'sonner';

// --- Components ---

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { delayedNavigate, triggerLoading } = useDelayedNavigation();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Wallet },
    { name: 'Tasks', path: '/tasks', icon: CheckCircle },
    { name: 'Earnings', path: '/earnings', icon: TrendingUp },
    { name: 'Withdraw', path: '/withdraw', icon: Landmark },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Upgrade', path: '/upgrade', icon: CreditCard },
  ];

  const handleNav = (path: string) => {
    setIsMenuOpen(false);
    delayedNavigate(path);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="p-4 flex items-center justify-between border-b bg-white sticky top-0 z-40">
        <h1 className="text-xl font-bold text-primary tracking-tight">EARNDAILY</h1>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => triggerLoading(() => toast.info("No new notifications"))}
            className="p-2 rounded-lg text-gray-500"
          >
            <Bell size={20} />
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg bg-secondary text-primary"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-64 bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex justify-between items-center">
                <span className="font-bold text-primary">Menu</span>
                <button onClick={() => setIsMenuOpen(false)} className="text-gray-400">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 p-4 flex flex-col gap-2">
                {menuItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      location.pathname === item.path 
                        ? 'bg-primary text-white' 
                        : 'hover:bg-secondary text-gray-700'
                    }`}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </button>
                ))}
              </nav>
              <div className="p-4 border-t">
                <button 
                  onClick={() => handleNav('/login')}
                  className="flex items-center gap-3 p-3 w-full text-red-500 font-medium"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 p-4 pb-12 overflow-y-auto">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};

// --- Pages ---

const SplashPage = ({ onComplete }: { onComplete: () => void }) => {
  return <LoadingOverlay isVisible={true} onFinished={onComplete} />;
};

const LoginPage = () => {
  const { delayedNavigate } = useDelayedNavigation();
  return (
    <div className="flex flex-col gap-6 pt-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-primary">Welcome Back</h2>
        <p className="text-gray-500">Sign in to your EARNDAILY account</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" placeholder="name@example.com" className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" className="h-12" />
        </div>
        <Button 
          className="w-full h-12 text-lg font-bold" 
          onClick={() => delayedNavigate('/dashboard')}
        >
          Login
        </Button>
        <div className="text-center">
          <button 
            onClick={() => delayedNavigate('/signup')}
            className="text-primary font-medium"
          >
            Don't have an account? Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

const SignupPage = () => {
  const { delayedNavigate } = useDelayedNavigation();
  return (
    <div className="flex flex-col gap-6 pt-12">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-primary">Join Us</h2>
        <p className="text-gray-500">Create your EARNDAILY account today</p>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" placeholder="John Doe" className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" type="email" placeholder="name@example.com" className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" className="h-12" />
        </div>
        <Button 
          className="w-full h-12 text-lg font-bold" 
          onClick={() => delayedNavigate('/dashboard')}
        >
          Sign Up
        </Button>
        <div className="text-center">
          <button 
            onClick={() => delayedNavigate('/login')}
            className="text-primary font-medium"
          >
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const { delayedNavigate } = useDelayedNavigation();
  return (
    <div className="space-y-6">
      <Card className="bg-primary text-white border-none shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Wallet size={120} />
        </div>
        <CardContent className="p-8 space-y-2">
          <p className="text-emerald-100 font-medium">Account Balance</p>
          <h3 className="text-4xl font-bold tracking-tight">₦45,500.00</h3>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card 
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => delayedNavigate('/tasks')}
        >
          <CardContent className="p-4 flex flex-col items-center gap-3">
            <div className="p-3 bg-secondary rounded-full text-primary">
              <CheckCircle size={24} />
            </div>
            <span className="font-bold">Daily Tasks</span>
          </CardContent>
        </Card>
        <Card 
          className="cursor-pointer hover:border-primary transition-colors"
          onClick={() => delayedNavigate('/earnings')}
        >
          <CardContent className="p-4 flex flex-col items-center gap-3">
            <div className="p-3 bg-secondary rounded-full text-primary">
              <TrendingUp size={24} />
            </div>
            <span className="font-bold">Earnings</span>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h4 className="font-bold text-lg">Recent Activities</h4>
        {[
          { title: 'Task Completed', amount: '+₦500', date: 'Today, 10:30 AM' },
          { title: 'Upgrade Plan', amount: '-₦3,000', date: 'Yesterday' },
          { title: 'Task Completed', amount: '+₦500', date: 'Jan 28, 2024' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border shadow-sm">
            <div className="flex gap-3 items-center">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <CheckCircle size={16} />
              </div>
              <div>
                <p className="font-bold text-sm">{item.title}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            </div>
            <span className={`font-bold ${item.amount.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
              {item.amount}
            </span>
          </div>
        ))}
      </div>
      
      <Button 
        className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg"
        onClick={() => delayedNavigate('/upgrade')}
      >
        Upgrade Account
      </Button>
    </div>
  );
};

const TasksPage = () => {
  const { triggerLoading } = useDelayedNavigation();
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-primary">Available Tasks</h2>
        <p className="text-gray-500">Complete tasks to earn daily rewards</p>
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex gap-4 items-center">
                <div className="p-3 bg-secondary rounded-xl text-primary font-bold text-xl">
                  {i}
                </div>
                <div>
                  <p className="font-bold">Daily Task #{i}</p>
                  <p className="text-sm text-gray-500">Reward: ₦500</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="rounded-xl border-primary text-primary hover:bg-primary hover:text-white"
                onClick={() => triggerLoading(() => toast.success('Task completed! ₦500 added.'))}
              >
                Start
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const WithdrawPage = () => {
  const { triggerLoading, delayedNavigate } = useDelayedNavigation();
  const [formData, setFormData] = useState({
    accountNumber: '',
    bank: '',
    amount: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.accountNumber || !formData.bank || !formData.amount) {
      toast.error('Please fill all fields');
      return;
    }
    triggerLoading(() => {
      toast.success('Withdrawal request submitted!');
      delayedNavigate('/dashboard');
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-primary">Withdraw Funds</h2>
        <p className="text-gray-500">Transfer your earnings to your bank account</p>
      </div>
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Bank Selection</Label>
              <select 
                className="w-full h-12 px-4 rounded-lg border bg-white"
                value={formData.bank}
                onChange={(e) => setFormData({...formData, bank: e.target.value})}
              >
                <option value="">Select Bank</option>
                <option value="access">Access Bank</option>
                <option value="gtb">GTBank</option>
                <option value="zenith">Zenith Bank</option>
                <option value="smartcash">Smartcash Bank</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Account Number</Label>
              <Input 
                placeholder="0123456789" 
                className="h-12" 
                value={formData.accountNumber}
                onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Withdrawal Amount</Label>
              <Input 
                type="number" 
                placeholder="Min: ₦5,000" 
                className="h-12"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <Button type="submit" className="w-full h-12 font-bold text-lg mt-4">
              Submit Withdrawal
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

const UpgradePage = () => {
  const { delayedNavigate } = useDelayedNavigation();
  return (
    <div className="space-y-6 pt-6">
      <div className="text-center space-y-2">
        <div className="inline-block p-4 bg-emerald-100 rounded-full text-primary mb-2">
          <TrendingUp size={48} />
        </div>
        <h2 className="text-3xl font-bold">Upgrade Plan</h2>
        <p className="text-gray-500 text-lg">Earn more with our premium plan</p>
      </div>
      
      <Card className="border-2 border-primary shadow-xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-primary">VIP Plan</CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="text-center">
            <span className="text-4xl font-bold">₦3,000</span>
            <span className="text-gray-500">/one-time</span>
          </div>
          <ul className="space-y-3">
            {['10 Daily Tasks', 'Double Referral Bonus', 'Priority Withdrawals', '24/7 Support'].map((feat) => (
              <li key={feat} className="flex items-center gap-3">
                <CheckCircle size={20} className="text-primary shrink-0" />
                <span className="text-gray-700">{feat}</span>
              </li>
            ))}
          </ul>
          <Button 
            className="w-full h-14 text-xl font-bold rounded-2xl shadow-lg"
            onClick={() => delayedNavigate('/payment-info')}
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

const PaymentInfoPage = () => {
  const { triggerLoading, delayedNavigate } = useDelayedNavigation();
  
  const handleConfirm = () => {
    triggerLoading(() => {
      toast.success('Payment confirmation received!');
      delayedNavigate('/dashboard');
    });
  };

  return (
    <div className="space-y-6 pt-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Payment Information</h2>
        <p className="text-gray-500">Transfer exactly ₦3,000 to the account below</p>
      </div>
      
      <Card className="bg-slate-50 border-dashed border-2">
        <CardContent className="p-8 space-y-6">
          <div className="space-y-1">
            <Label className="text-gray-500">Account Number</Label>
            <div className="flex items-center justify-between">
              <p className="text-2xl font-mono font-bold tracking-wider">9127168272</p>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText('9127168272');
                  toast.success('Copied to clipboard');
                }}
                className="text-primary text-sm font-bold underline"
              >
                Copy
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label className="text-gray-500">Bank</Label>
              <p className="font-bold">Smartcash Bank</p>
            </div>
            <div className="space-y-1">
              <Label className="text-gray-500">Account Name</Label>
              <p className="font-bold">Gabriel James</p>
            </div>
          </div>
          
          <div className="p-4 bg-emerald-50 rounded-lg flex gap-3 text-emerald-800 text-sm">
            <CheckCircle size={18} className="shrink-0" />
            <p>Your account will be upgraded automatically within 5 minutes of payment.</p>
          </div>
        </CardContent>
      </Card>
      
      <Button 
        className="w-full h-14 text-xl font-bold rounded-2xl shadow-lg"
        onClick={handleConfirm}
      >
        Confirm Payment
      </Button>
      
      <button 
        onClick={() => delayedNavigate('/upgrade')}
        className="w-full text-gray-500 font-medium py-2"
      >
        Cancel and go back
      </button>
    </div>
  );
};

const ProfilePage = () => {
  const { triggerLoading } = useDelayedNavigation();
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center text-primary">
          <User size={48} />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold">Gabriel James</h2>
          <p className="text-gray-500">gabriel.j@example.com</p>
        </div>
      </div>
      
      <div className="space-y-2">
        {[
          { icon: User, label: 'Edit Profile' },
          { icon: CreditCard, label: 'Payment Methods' },
          { icon: TrendingUp, label: 'Earnings History' },
          { icon: LogOut, label: 'Security', color: 'text-red-500' },
        ].map((item, i) => (
          <button 
            key={i} 
            className="w-full flex items-center justify-between p-4 bg-white rounded-xl border hover:border-primary transition-colors"
            onClick={() => triggerLoading(() => toast.info(`${item.label} feature coming soon!`))}
          >
            <div className={`flex items-center gap-3 ${item.color || 'text-gray-700'}`}>
              <item.icon size={20} />
              <span className="font-bold">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );
};

const EarningsPage = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-primary">Total Earnings</h2>
        <p className="text-gray-500">Track your daily income and bonuses</p>
      </div>
      
      <div className="grid gap-4">
        {[
          { label: 'Task Earnings', amount: '₦32,500', color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Referral Bonus', amount: '₦13,000', color: 'bg-blue-50 text-blue-600' },
          { label: 'Pending Rewards', amount: '₦1,500', color: 'bg-amber-50 text-amber-600' },
        ].map((item, i) => (
          <Card key={i}>
            <CardContent className="p-6 flex justify-between items-center">
              <span className="font-medium text-gray-600">{item.label}</span>
              <span className={`text-xl font-bold px-3 py-1 rounded-lg ${item.color}`}>
                {item.amount}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="bg-primary text-white p-6">
        <h4 className="font-bold mb-4">Earnings Chart</h4>
        <div className="h-32 flex items-end gap-2 justify-around">
          {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
            <div 
              key={i} 
              className="w-full bg-white/20 rounded-t-md" 
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex justify-around mt-2 text-[10px] opacity-60">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <span key={d}>{d}</span>)}
        </div>
      </Card>
    </div>
  );
};

// --- App Root ---

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashPage onComplete={() => setShowSplash(false)} />;
  }

  return (
    <NavigationProvider>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/tasks" element={<Layout><TasksPage /></Layout>} />
        <Route path="/earnings" element={<Layout><EarningsPage /></Layout>} />
        <Route path="/withdraw" element={<Layout><WithdrawPage /></Layout>} />
        <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/upgrade" element={<Layout><UpgradePage /></Layout>} />
        <Route path="/payment-info" element={<Layout><PaymentInfoPage /></Layout>} />
      </Routes>
    </NavigationProvider>
  );
}

export default App;
