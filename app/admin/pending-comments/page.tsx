import { Check, X, Trash2, ExternalLink, MessageSquare, Clock } from 'lucide-react';
import Link from 'next/link';

const mockComments = [
  { id: 88, toolId: 42, toolName: 'Cursor', author: 'Alex', content: 'Useful editor, but pricing should be clearer.', status: 'PENDING', createdAt: '2026-03-15T09:30:00Z' },
  { id: 89, toolId: 12, toolName: 'Vercel', author: 'Spammer123', content: 'Buy cheap watches here http://spam.com', status: 'PENDING', createdAt: '2026-03-15T10:15:00Z' },
];

export default function PendingCommentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Pending Comments</h1>
          <p className="text-sm text-zinc-400 mt-1">Moderate user comments before they appear on tool pages.</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockComments.map((comment) => (
          <div key={comment.id} className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg p-5 flex gap-4 transition-colors hover:bg-zinc-800/20">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 border border-zinc-700 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-zinc-200">{comment.author}</span>
                  <span className="text-zinc-600 text-sm">on</span>
                  <Link href={`/admin/tools/${comment.toolId}/preview`} className="text-cyan-500 hover:text-cyan-400 text-sm font-medium flex items-center gap-1">
                    {comment.toolName} <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-500">
                  <Clock className="w-3 h-3" />
                  {new Date(comment.createdAt).toLocaleTimeString()}
                </div>
              </div>
              
              <p className="text-zinc-300 text-sm mt-2 bg-zinc-950/50 p-3 rounded-md border border-zinc-800/50">
                {comment.content}
              </p>

              <div className="flex items-center gap-3 mt-4">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-md text-sm font-medium transition-colors">
                  <Check className="w-4 h-4" /> Approve
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20 rounded-md text-sm font-medium transition-colors">
                  <X className="w-4 h-4" /> Reject
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 rounded-md text-sm font-medium transition-colors ml-auto">
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
