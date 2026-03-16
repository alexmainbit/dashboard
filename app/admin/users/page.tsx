import { Users, Shield, MoreHorizontal, Plus, Search, Mail, Key } from 'lucide-react';

// Mock data based on provided schema
const mockUsers = [
  { id: 7, email: 'ops@example.com', name: 'Admin User', role: 'ADMIN', provider: 'EMAIL', createdAt: '2026-01-10T08:00:00Z' },
  { id: 8, email: 'reviewer1@example.com', name: 'Sarah Chen', role: 'EDITOR', provider: 'GOOGLE', createdAt: '2026-02-15T10:30:00Z' },
  { id: 9, email: 'crawler-bot@system.local', name: 'Crawler Service', role: 'SYSTEM', provider: 'SYSTEM', createdAt: '2025-11-01T00:00:00Z' },
  { id: 10, email: 'guest.author@example.com', name: 'Mike Ross', role: 'USER', provider: 'GITHUB', createdAt: '2026-03-01T14:20:00Z' },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Users</h1>
          <p className="text-sm text-zinc-400 mt-1">Manage admin access, editors, and platform users.</p>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <Plus className="w-4 h-4" />
          Create User
        </button>
      </div>

      {/* Filters & Actions Bar */}
      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800/50 p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search by email or name..." 
              className="w-64 bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>
          <select className="bg-zinc-950 border border-zinc-800 rounded-md px-3 py-1.5 text-sm text-zinc-300 focus:outline-none focus:border-cyan-500/50">
            <option value="">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="EDITOR">Editor</option>
            <option value="USER">User</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Provider</th>
              <th className="px-6 py-4 font-medium">Joined</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {mockUsers.map((user) => (
              <tr key={user.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 font-medium border border-zinc-700">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-zinc-200">{user.name}</div>
                      <div className="text-zinc-500 text-xs mt-0.5 flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                    user.role === 'ADMIN' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                    user.role === 'EDITOR' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    user.role === 'SYSTEM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-zinc-800 text-zinc-300 border-zinc-700'
                  }`}>
                    {user.role === 'ADMIN' && <Shield className="w-3 h-3" />}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs">
                    {user.provider}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400 font-mono text-xs">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors" title="Edit Role">
                      <Shield className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-zinc-400 hover:text-amber-400 hover:bg-amber-500/10 rounded transition-colors" title="Reset Password">
                      <Key className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
