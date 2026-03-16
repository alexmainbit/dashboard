import { Check, X, Edit, ExternalLink, AlertCircle, Bot, ThumbsUp, ThumbsDown, Clock, Image as ImageIcon, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function ToolPreviewPage() {
  // Static mock data for preview
  const tool = {
    id: 42,
    name: 'Cursor',
    url: 'https://cursor.sh',
    description: 'AI-first code editor for debugging, refactoring, and faster delivery.',
    category: 'Code & Development',
    pricing: 'FREEMIUM',
    pros: ['Fast iteration', 'Strong coding UX'],
    cons: ['Needs manual review'],
    artifacts: { screenshot: 'ready', longForm: 'weak', pricingConfidence: 'LOW', pricingEvidence: ['Pricing page mentions Pro plan'] }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">QA Workspace: {tool.name}</h1>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
              PENDING REVIEW
            </span>
          </div>
          <p className="text-sm text-zinc-400 mt-1">Verify crawler artifacts and AI-generated content before publishing.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/admin/tools/${tool.id}/edit`} className="flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-md text-sm font-medium transition-colors">
            <Edit className="w-4 h-4" /> Edit Full Details
          </Link>
        </div>
      </div>

      {/* Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        
        {/* Left Col: Visuals & Basic Info */}
        <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
          {/* Screenshot Panel */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center justify-between">
              <h2 className="font-medium text-zinc-200 flex items-center gap-2 text-sm">
                <ImageIcon className="w-4 h-4 text-zinc-400" /> Screenshot
              </h2>
              <a href={tool.url} target="_blank" rel="noreferrer" className="text-xs text-cyan-500 hover:text-cyan-400 flex items-center gap-1">
                Visit Source <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="p-4 bg-zinc-950/50 aspect-video flex items-center justify-center border-b border-zinc-800/50 relative group">
              {/* Placeholder for actual image */}
              <div className="text-zinc-600 flex flex-col items-center gap-2">
                <ImageIcon className="w-8 h-8 opacity-50" />
                <span className="text-xs">Screenshot from CDN</span>
              </div>
            </div>
          </div>

          {/* Basic Info Panel */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800/50 bg-zinc-950/50">
              <h2 className="font-medium text-zinc-200 text-sm">Basic Information</h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <div className="text-xs text-zinc-500 mb-1">Description</div>
                <p className="text-sm text-zinc-300">{tool.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Category</div>
                  <div className="text-sm text-zinc-300">{tool.category}</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Pricing Model</div>
                  <div className="text-sm text-zinc-300">{tool.pricing}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: AI & Crawler Artifacts */}
        <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
          
          {/* AI Content Panel */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center gap-2">
              <Bot className="w-4 h-4 text-cyan-500" />
              <h2 className="font-medium text-zinc-200 text-sm">AI Extracted Content</h2>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 mb-2 text-sm font-medium">
                  <ThumbsUp className="w-4 h-4" /> Pros
                </div>
                <ul className="space-y-1.5">
                  {tool.pros.map((pro, i) => (
                    <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                      <span className="text-emerald-500/50 mt-0.5">•</span> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-zinc-800/50">
                <div className="flex items-center gap-2 text-rose-400 mb-2 text-sm font-medium">
                  <ThumbsDown className="w-4 h-4" /> Cons
                </div>
                <ul className="space-y-1.5">
                  {tool.cons.map((con, i) => (
                    <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                      <span className="text-rose-500/50 mt-0.5">•</span> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Crawler Signals Panel */}
          <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <h2 className="font-medium text-zinc-200 text-sm">Crawler Signals</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
                <div className="flex items-center gap-3">
                  <DollarSign className="w-4 h-4 text-zinc-500" />
                  <span className="text-sm text-zinc-300">Pricing Confidence</span>
                </div>
                <span className="inline-flex items-center px-2 py-1 rounded text-xs border bg-amber-500/10 text-amber-400 border-amber-500/20">
                  {tool.artifacts.pricingConfidence}
                </span>
              </div>
              <div>
                <div className="text-xs text-zinc-500 mb-2">Pricing Evidence Found:</div>
                <div className="text-sm text-zinc-400 bg-zinc-950 p-3 rounded-md border border-zinc-800 font-mono text-xs">
                  "{tool.artifacts.pricingEvidence[0]}"
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="mt-6 shrink-0 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/50 rounded-xl p-4 flex items-center justify-between shadow-2xl">
        <div className="text-sm text-zinc-400 flex items-center gap-2">
          <Clock className="w-4 h-4" /> Submitted 2 hours ago
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-md text-sm font-medium transition-colors">
            <X className="w-4 h-4" /> Reject
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded-md text-sm font-medium transition-colors shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Check className="w-4 h-4" /> Approve & Publish
          </button>
        </div>
      </div>
    </div>
  );
}
