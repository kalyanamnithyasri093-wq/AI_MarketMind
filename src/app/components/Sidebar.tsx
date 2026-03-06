import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Sparkles, 
  MessageCircle, 
  Target, 
  BarChart3,
  Brain
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/chatbot', icon: MessageSquare, label: 'AI Assistant' },
    { path: '/ad-generator', icon: Sparkles, label: 'Ad Generator' },
    { path: '/sentiment', icon: MessageCircle, label: 'Sentiment Analysis' },
    { path: '/campaigns', icon: Target, label: 'Campaigns' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' }
  ];
  
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl">MarketMind</h1>
            <p className="text-xs text-gray-500">AI Marketing Intelligence</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4">
          <p className="text-sm font-semibold text-gray-800 mb-1">AI-Powered Platform</p>
          <p className="text-xs text-gray-600">
            Trained on 40+ marketing scenarios and best practices
          </p>
        </div>
      </div>
    </aside>
  );
}
