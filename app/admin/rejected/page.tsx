import { Search, Edit, RefreshCw, XCircle } from 'lucide-react';
import Link from 'next/link';

const mockRejected = [
  { id: 99, name: 'SpamTool', url: 'https://spam.example.com', reason: 'Low quality / Spam', rejectedAt: '2026-03-14' },
  { id: 100, name: 'BrokenLinkAI', url: 'https://broken.ai', reason: 'Site offline', rejectedAt: '2026-03-12' },
];

export default function RejectedToolsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Rejected Tools</h1>
          <p className="text-sm text-zinc-400 mt-1">Tools that failed QA or were flagged as spam.</p>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">Tool</th>
              <th className="px-6 py-4 font-medium">Rejection Reason</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {mockRejected.map((tool) => (
              <tr key={tool.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-200 flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-rose-500" />
                    {tool.name}
                  </div>
                  <div className="text-zinc-500 text-xs mt-0.5">{tool.url}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
                    {tool.reason}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400 font-mono text-xs">
                  {tool.rejectedAt}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-zinc-400 hover:text-amber-400 hover:bg-amber-500/10 rounded transition-colors" title="Restore to Pending">
                      <RefreshCw className="w-4 h-4" />
                    </button>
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
