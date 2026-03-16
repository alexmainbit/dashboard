import Link from 'next/link';
import { 
  LayoutDashboard, 
  Bot, 
  UserCircle, 
  Activity, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  Tags, 
  Users, 
  Settings,
  LogOut
} from 'lucide-react';

const navGroups = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    ]
  },
  {
    title: 'Queues & Signals',
    items: [
      { name: 'Crawler Submissions', href: '/admin/crawler-submissions', icon: Bot },
      { name: 'User Submissions', href: '/admin/user-submissions', icon: UserCircle },
      { name: 'Crawler Signals', href: '/admin/crawler-signals', icon: Activity },
      { name: 'Pending Comments', href: '/admin/pending-comments', icon: MessageSquare },
    ]
  },
  {
    title: 'Directory',
    items: [
      { name: 'Published Tools', href: '/admin/published', icon: CheckCircle2 },
      { name: 'Rejected Tools', href: '/admin/rejected', icon: XCircle },
      { name: 'Categories', href: '/admin/categories', icon: Tags },
    ]
  },
  {
    title: 'System',
    items: [
      { name: 'Users', href: '/admin/users', icon: Users },
      { name: 'Settings', href: '/admin/settings', icon: Settings },
    ]
  }
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800/50 flex flex-col h-full">
      <div className="h-14 flex items-center px-6 border-b border-zinc-800/50">
        <div className="flex items-center gap-2 text-cyan-500 font-semibold text-lg tracking-tight">
          <div className="w-6 h-6 rounded bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
            <Bot className="w-4 h-4" />
          </div>
          RepoForAI
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
        {navGroups.map((group, i) => (
          <div key={i}>
            <div className="px-3 mb-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">
              {group.title}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                // In a real app, use usePathname to check active state
                const isActive = false; 
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                      isActive 
                        ? 'bg-zinc-800/50 text-cyan-400 font-medium' 
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/30'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-zinc-800/50">
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/30 transition-colors">
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
