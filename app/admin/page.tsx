import { Activity, CheckCircle2, Clock, MessageSquare, ArrowRight, Bot, Users, Globe } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { name: 'Total Published', value: '1,248', icon: Globe, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
  { name: 'Crawler Pending', value: '142', icon: Bot, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  { name: 'User Pending', value: '28', icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { name: 'Pending Comments', value: '15', icon: MessageSquare, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
];

export default function AdminIndex() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Dashboard</h1>
        <p className="text-sm text-zinc-400 mt-1">Overview of your directory\'s performance and pending tasks.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center border ${stat.bg} ${stat.color} ${stat.border}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-zinc-100">{stat.value}</div>
                <div className="text-sm text-zinc-500 font-medium">{stat.name}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-zinc-800/50 flex items-center justify-between">
            <h2 className="font-medium text-zinc-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500" />
              Recent Tool Activity
            </h2>
            <Link href="/admin/published" className="text-xs text-cyan-500 hover:text-cyan-400 font-medium flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="p-5 flex-1">
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 ring-4 ring-emerald-500/10"></div>
                  <div>
                    <p className="text-sm text-zinc-300">
                      <span className="font-medium text-zinc-100">Cursor</span> was approved and published.
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">2 hours ago by Admin User</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions / Queues */}
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-zinc-800/50">
            <h2 className="font-medium text-zinc-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              Action Required
            </h2>
          </div>
          <div className="p-2 flex-1">
            <div className="space-y-1">
              <Link href="/admin/crawler-submissions" className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-200 group-hover:text-cyan-400 transition-colors">Review Crawler Submissions</div>
                    <div className="text-xs text-zinc-500">142 tools waiting for QA</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 transition-colors" />
              </Link>
              
              <Link href="/admin/pending-comments" className="flex items-center justify-between p-3 rounded-lg hover:bg-zinc-800/50 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-200 group-hover:text-cyan-400 transition-colors">Moderate Comments</div>
                    <div className="text-xs text-zinc-500">15 new comments flagged</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 transition-colors" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
