import { Save, Key, Globe, ShieldCheck, Bot } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">System Settings</h1>
          <p className="text-sm text-zinc-400 mt-1">Configure platform behavior, API keys, and review policies.</p>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="space-y-8">
        {/* Site Config */}
        <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center gap-2">
            <Globe className="w-4 h-4 text-zinc-400" />
            <h2 className="font-medium text-zinc-200">Site Configuration</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Site Name</label>
                <input type="text" defaultValue="RepoForAI" className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-zinc-300">Contact Email</label>
                <input type="email" defaultValue="hello@repoforai.com" className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">SEO Description</label>
              <textarea rows={3} defaultValue="The best directory for AI tools and resources." className="w-full bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 custom-scrollbar" />
            </div>
          </div>
        </section>

        {/* Crawler & API */}
        <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center gap-2">
            <Bot className="w-4 h-4 text-zinc-400" />
            <h2 className="font-medium text-zinc-200">Crawler & API Keys</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300">Crawler API Key</label>
              <div className="flex gap-2">
                <input type="password" defaultValue="sk_live_1234567890" className="flex-1 bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 text-sm text-zinc-200 focus:outline-none focus:border-cyan-500/50 font-mono" />
                <button className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-md text-sm font-medium transition-colors">Regenerate</button>
              </div>
              <p className="text-xs text-zinc-500">Used by the ingestion worker to submit new tools.</p>
            </div>
          </div>
        </section>

        {/* Review Policies */}
        <section className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-800/50 bg-zinc-950/50 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-zinc-400" />
            <h2 className="font-medium text-zinc-200">Review Policies</h2>
          </div>
          <div className="p-6 space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-cyan-500 focus:ring-cyan-500/50 focus:ring-offset-zinc-950" />
              <div>
                <div className="text-sm font-medium text-zinc-200">Require manual approval for user submissions</div>
                <div className="text-xs text-zinc-500">If disabled, user submissions go live immediately.</div>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-zinc-700 bg-zinc-950 text-cyan-500 focus:ring-cyan-500/50 focus:ring-offset-zinc-950" />
              <div>
                <div className="text-sm font-medium text-zinc-200">Require manual approval for comments</div>
                <div className="text-xs text-zinc-500">Prevent spam by reviewing comments before they are public.</div>
              </div>
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}
