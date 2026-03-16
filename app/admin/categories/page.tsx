import { Plus, GripVertical, Edit2, Trash2, Search, Code, Image as ImageIcon, MessageSquare, Video } from 'lucide-react';

const mockCategories = [
  { id: 5, name: 'Code & Development', slug: 'code-development', icon: Code, order: 1, count: 142 },
  { id: 6, name: 'Image Generation', slug: 'image-generation', icon: ImageIcon, order: 2, count: 89 },
  { id: 7, name: 'Chatbots & Assistants', slug: 'chatbots', icon: MessageSquare, order: 3, count: 215 },
  { id: 8, name: 'Video Editing', slug: 'video-editing', icon: Video, order: 4, count: 45 },
];

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Categories</h1>
          <p className="text-sm text-zinc-400 mt-1">Manage taxonomy, icons, and display order.</p>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <Plus className="w-4 h-4" />
          Create Category
        </button>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-lg overflow-hidden">
        <div className="px-6 py-3 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center text-xs font-medium text-zinc-400 uppercase tracking-wider">
          <div className="w-10"></div>
          <div className="flex-1">Category Info</div>
          <div className="w-32 text-center">Tools Count</div>
          <div className="w-24 text-right">Actions</div>
        </div>
        
        <div className="divide-y divide-zinc-800/50">
          {mockCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="flex items-center px-6 py-4 hover:bg-zinc-800/20 transition-colors group bg-zinc-900/30">
                <div className="w-10 text-zinc-600 cursor-grab hover:text-zinc-300">
                  <GripVertical className="w-5 h-5" />
                </div>
                <div className="flex-1 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-zinc-200">{cat.name}</div>
                    <div className="text-xs text-zinc-500 font-mono mt-0.5">/{cat.slug}</div>
                  </div>
                </div>
                <div className="w-32 text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {cat.count}
                  </span>
                </div>
                <div className="w-24 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-1.5 text-zinc-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors" title="Edit">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
