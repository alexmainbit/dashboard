import { Search, Eye, Edit, ExternalLink, CheckCircle2, Globe } from 'lucide-react';
import Link from 'next/link';

const mockPublished = [
  { id: 1, name: 'ChatGPT', url: 'https://chat.openai.com', category: 'Chatbots', pricing: 'FREEMIUM', views: 12500, publishedAt: '2025-10-01' },
  { id: 2, name: 'Midjourney', url: 'https://midjourney.com', category: 'Image Generation', pricing: 'PAID', views: 8400, publishedAt: '2025-11-15' },
];

export default function PublishedToolsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Published Tools</h1>
          <p className="text-sm text-zinc-400 mt-1">Manage live tools currently visible in the directory.</p>
        </div>
      </div>

      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800/50 p-3 rounded-lg">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input type="text" placeholder="Search live tools..." className="w-64 bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50" />
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">Tool</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Pricing</th>
              <th className="px-6 py-4 font-medium">Traffic</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {mockPublished.map((tool) => (
              <tr key={tool.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {tool.name}
                  </div>
                  <div className="text-zinc-500 text-xs mt-0.5">{tool.url}</div>
                </td>
                <td className="px-6 py-4 text-zinc-400">{tool.category}</td>
                <td className="px-6 py-4 text-zinc-400">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs">
                    {tool.pricing}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-400 font-mono text-xs">
                  {tool.views.toLocaleString()} views
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href={`/tool/${tool.id}`} target="_blank" rel="noreferrer" className="p-1.5 text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors" title="View on Site">
                      <Globe className="w-4 h-4" />
                    </a>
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
