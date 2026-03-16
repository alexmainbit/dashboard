import { Search, Filter, Eye, Edit, ExternalLink, UserCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const mockSubmissions = [
  { id: 45, name: 'SuperAI', url: 'https://superai.example.com', submitter: 'user@example.com', category: 'Missing', pricing: 'FREEMIUM' },
  { id: 46, name: 'CodeAssist', url: 'https://codeassist.dev', submitter: 'dev@codeassist.dev', category: 'Code & Development', pricing: 'PAID' },
];

export default function UserSubmissionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">User Submissions</h1>
          <p className="text-sm text-zinc-400 mt-1">Review tools actively submitted by community users.</p>
        </div>
      </div>

      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800/50 p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input type="text" placeholder="Search submissions..." className="w-64 bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50" />
          </div>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">Tool</th>
              <th className="px-6 py-4 font-medium">Submitter</th>
              <th className="px-6 py-4 font-medium">Category Status</th>
              <th className="px-6 py-4 font-medium">Pricing</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {mockSubmissions.map((tool) => (
              <tr key={tool.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-200 flex items-center gap-2">
                    {tool.name}
                    <a href={tool.url} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-cyan-400 transition-colors">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="text-zinc-500 text-xs mt-0.5">{tool.url}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <UserCircle className="w-4 h-4" />
                    {tool.submitter}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs border ${
                    tool.category === 'Missing' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    {tool.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs">
                    {tool.pricing}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href={`/admin/tools/${tool.id}/preview`} className="p-1.5 text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors" title="Preview & QA">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link href={`/admin/tools/${tool.id}/edit`} className="p-1.5 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors" title="Edit">
                      <Edit className="w-4 h-4" />
                    </Link>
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
