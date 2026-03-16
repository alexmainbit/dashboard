import { Search, Filter, Eye, Edit, ExternalLink, AlertTriangle, CheckCircle, Image as ImageIcon, FileText, DollarSign } from 'lucide-react';
import Link from 'next/link';

const mockSubmissions = [
  { id: 42, name: 'Cursor', url: 'https://cursor.sh', status: 'PENDING', artifacts: { screenshot: 'ready', longForm: 'weak', pricing: 'LOW' } },
  { id: 43, name: 'Midjourney', url: 'https://midjourney.com', status: 'PENDING', artifacts: { screenshot: 'missing', longForm: 'ready', pricing: 'HIGH' } },
  { id: 44, name: 'ChatGPT', url: 'https://chat.openai.com', status: 'PENDING', artifacts: { screenshot: 'ready', longForm: 'ready', pricing: 'HIGH' } },
];

export default function CrawlerSubmissionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Crawler Submissions</h1>
          <p className="text-sm text-zinc-400 mt-1">Review and repair tools automatically ingested by the crawler.</p>
        </div>
      </div>

      {/* Repair Lanes (Tabs) */}
      <div className="flex items-center gap-2 border-b border-zinc-800/50 pb-px overflow-x-auto custom-scrollbar">
        {['All Pending', 'Missing Screenshot', 'Thin Content', 'Weak Pricing', 'Ready to Publish'].map((tab, i) => (
          <button key={tab} className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
            i === 0 ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
          }`}>
            {tab}
            {i === 1 && <span className="ml-2 bg-rose-500/10 text-rose-400 py-0.5 px-2 rounded-full text-xs">12</span>}
            {i === 4 && <span className="ml-2 bg-emerald-500/10 text-emerald-400 py-0.5 px-2 rounded-full text-xs">8</span>}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800/50 p-3 rounded-lg">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input type="text" placeholder="Search tools..." className="w-64 bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-1.5 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50" />
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-md text-sm text-zinc-300 hover:bg-zinc-800 transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">Tool</th>
              <th className="px-6 py-4 font-medium">Quality Signals</th>
              <th className="px-6 py-4 font-medium">Status</th>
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
                  <div className="flex items-center gap-2">
                    {/* Screenshot Signal */}
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs border ${
                      tool.artifacts.screenshot === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`} title="Screenshot Status">
                      <ImageIcon className="w-3 h-3" />
                      {tool.artifacts.screenshot === 'ready' ? 'OK' : 'Missing'}
                    </span>
                    {/* Long Form Signal */}
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs border ${
                      tool.artifacts.longForm === 'ready' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`} title="Content Quality">
                      <FileText className="w-3 h-3" />
                      {tool.artifacts.longForm === 'ready' ? 'Rich' : 'Thin'}
                    </span>
                    {/* Pricing Signal */}
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs border ${
                      tool.artifacts.pricing === 'HIGH' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`} title="Pricing Confidence">
                      <DollarSign className="w-3 h-3" />
                      {tool.artifacts.pricing === 'HIGH' ? 'High' : 'Low'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <AlertTriangle className="w-3 h-3" /> PENDING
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
