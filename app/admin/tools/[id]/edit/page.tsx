import { Save, ArrowLeft, Image as ImageIcon, Link as LinkIcon, Tag, AlignLeft, DollarSign, Bot } from 'lucide-react';
import Link from 'next/link';

export default function ToolEditPage() {
  const tool = {
    id: 42,
    name: 'Cursor',
    slug: 'cursor-1700000000',
    url: 'https://cursor.sh',
    description: 'AI-first code editor for debugging, refactoring, and faster delivery.',
    categoryId: 5,
    pricing: 'FREEMIUM',
    status: 'PENDING',
    featured: false,
    aiProcessed: true,
    bestFor: 'Developers and startup teams',
    pros: '["Fast iteration", "Strong coding UX"]',
    cons: '["Needs manual review"]',
    editorNotes: 'Submitted by crawler'
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/admin/tools/${tool.id}/preview`} className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 rounded-md transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Edit Tool</h1>
            <p className="text-sm text-zinc-400 mt-1">Update metadata, AI content, and categorization.</p>
          </div>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Form */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 space-y-4">
            <h2 className="font-medium text-zinc-200 border-b border-zinc-800/50 pb-2 mb-4">Basic Information</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Tool Name</label>
                <input type="text" defaultValue={tool.name} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Slug</label>
                <input type="text" defaultValue={tool.slug} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 font-mono" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Website URL</label>
              <div className="relative">
                <LinkIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input type="url" defaultValue={tool.url} className="w-full bg-zinc-950 border border-zinc-800 rounded-md pl-9 pr-4 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Description</label>
              <textarea rows={3} defaultValue={tool.description} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 custom-scrollbar" />
            </div>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 space-y-4">
            <h2 className="font-medium text-zinc-200 border-b border-zinc-800/50 pb-2 mb-4 flex items-center gap-2">
              <Bot className="w-4 h-4 text-cyan-500" /> AI Generated Content
            </h2>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Best For</label>
              <input type="text" defaultValue={tool.bestFor} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Pros (JSON Array)</label>
                <textarea rows={4} defaultValue={tool.pros} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 font-mono custom-scrollbar" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Cons (JSON Array)</label>
                <textarea rows={4} defaultValue={tool.cons} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 font-mono custom-scrollbar" />
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar Form */}
        <div className="space-y-6">
          <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 space-y-4">
            <h2 className="font-medium text-zinc-200 border-b border-zinc-800/50 pb-2 mb-4">Categorization</h2>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Status</label>
              <select defaultValue={tool.status} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50">
                <option value="PENDING">Pending</option>
                <option value="PUBLISHED">Published</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Category</label>
              <select defaultValue={tool.categoryId} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50">
                <option value={5}>Code & Development</option>
                <option value={6}>Image Generation</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Pricing</label>
              <select defaultValue={tool.pricing} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50">
                <option value="FREE">Free</option>
                <option value="FREEMIUM">Freemium</option>
                <option value="PAID">Paid</option>
              </select>
            </div>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 space-y-4">
            <h2 className="font-medium text-zinc-200 border-b border-zinc-800/50 pb-2 mb-4">Internal</h2>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked={tool.featured} className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-cyan-500 focus:ring-cyan-500/50 focus:ring-offset-zinc-950" />
              <span className="text-sm font-medium text-zinc-200">Featured Tool</span>
            </label>

            <div className="space-y-1.5 pt-2">
              <label className="text-sm font-medium text-zinc-300">Editor Notes</label>
              <textarea rows={3} defaultValue={tool.editorNotes} className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 custom-scrollbar" />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
