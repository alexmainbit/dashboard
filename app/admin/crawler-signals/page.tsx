import { Search, ExternalLink, Activity, Image as ImageIcon, FileText, DollarSign, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const mockSignals = [
  { id: 101, name: 'AutoGPT', url: 'https://autogpt.net', screenshotQuality: 'POOR', contentQuality: 'THIN', pricingQuality: 'UNKNOWN' },
  { id: 102, name: 'FakeAI', url: 'https://fakeai.io', screenshotQuality: 'READY', contentQuality: 'SPAM', pricingQuality: 'LOW' },
];

export default function CrawlerSignalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Crawler Signals</h1>
          <p className="text-sm text-zinc-400 mt-1">Monitor ingestion quality and identify low-quality automated submissions.</p>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-zinc-400 uppercase bg-zinc-950/50 border-b border-zinc-800/50">
            <tr>
              <th className="px-6 py-4 font-medium">Tool Target</th>
              <th className="px-6 py-4 font-medium">Screenshot Quality</th>
              <th className="px-6 py-4 font-medium">Content Quality</th>
              <th className="px-6 py-4 font-medium">Pricing Evidence</th>
              <th className="px-6 py-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {mockSignals.map((signal) => (
              <tr key={signal.id} className="hover:bg-zinc-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-200">{signal.name}</div>
                  <div className="text-zinc-500 text-xs mt-0.5">{signal.url}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border ${
                    signal.screenshotQuality === 'POOR' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    <ImageIcon className="w-3 h-3" /> {signal.screenshotQuality}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border ${
                    signal.contentQuality === 'SPAM' || signal.contentQuality === 'THIN' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    <FileText className="w-3 h-3" /> {signal.contentQuality}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border ${
                    signal.pricingQuality === 'UNKNOWN' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}>
                    <DollarSign className="w-3 h-3" /> {signal.pricingQuality}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/admin/tools/${signal.id}/preview`} className="text-cyan-500 hover:text-cyan-400 font-medium text-xs">
                    Investigate
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
