import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Search,
  User,
} from 'lucide-react';
import { buildToolsTree, type ToolNode } from './tools/registry';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const toolsTree = buildToolsTree();

function findFirstSelectable(node: ToolNode): ToolNode | null {
  if (node.type === 'tool') return node;
  if (node.type === 'dir') {
    for (const child of node.children) {
      const found = findFirstSelectable(child);
      if (found) return found;
    }
  }
  return null;
}

function nodeMatchesQuery(node: ToolNode, q: string): boolean {
  if (!q) return true;
  const query = q.toLowerCase();
  if (node.type === 'tool') return node.title.toLowerCase().includes(query);
  if (node.type === 'dir') return node.name.toLowerCase().includes(query) || node.children.some((c) => nodeMatchesQuery(c, q));
  return true;
}

function collectTools(node: ToolNode, acc: Extract<ToolNode, { type: 'tool' }>[] = []) {
  if (node.type === 'tool') acc.push(node);
  if (node.type === 'dir') node.children.forEach((c) => collectTools(c, acc));
  return acc;
}

function buildPathIndex(node: ToolNode, map: Map<string, string> = new Map()) {
  if (node.type === 'tool') map.set(node.path || '/', node.id);
  if (node.type === 'dir') node.children.forEach((c) => buildPathIndex(c, map));
  return map;
}

function findAncestorDirIds(node: ToolNode, targetId: string, pathAcc: string[] = []): string[] | null {
  if (node.type === 'tool') return node.id === targetId ? pathAcc : null;
  if (node.id === targetId) return pathAcc;
  for (const child of node.children) {
    if (child.type === 'dir') {
      const found = findAncestorDirIds(child, targetId, [...pathAcc, child.id]);
      if (found) return found;
    } else if (child.id === targetId) {
      return pathAcc;
    }
  }
  return null;
}

function AppInner() {
  const [query, setQuery] = useState('');
  const initialActiveId = useMemo(() => findFirstSelectable(toolsTree)?.id ?? null, []);
  const [activeId, setActiveId] = useState<string | null>(initialActiveId);
  const [openDirs, setOpenDirs] = useState<Record<string, boolean>>({ tools: true });

  const navigate = useNavigate();
  const location = useLocation();

  const tools = useMemo(() => collectTools(toolsTree), []);
  const firstToolPath = useMemo(() => tools[0]?.path ?? '/', [tools]);
  const pathIndex = useMemo(() => buildPathIndex(toolsTree), []);

  useEffect(() => {
    const id = pathIndex.get(location.pathname);
    if (id) setActiveId(id);
  }, [location.pathname, pathIndex]);

  useEffect(() => {
    if (!activeId) return;
    const ancestors = findAncestorDirIds(toolsTree, activeId) ?? [];
    if (ancestors.length === 0) return;
    setOpenDirs((prev) => {
      const next = { ...prev };
      ancestors.forEach((id) => {
        next[id] = true;
      });
      return next;
    });
  }, [activeId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="h-16 px-5 flex items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-600" />
            <span className="font-extrabold tracking-tight">ToolBox</span>
          </div>

          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="도구 검색"
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm text-slate-600">
            <button className="hover:text-slate-900">Product Finder</button>
            <button className="hover:text-slate-900 inline-flex items-center gap-1">
              Categories <ChevronDown className="w-4 h-4" />
            </button>
            <button className="hover:text-slate-900">Extensions</button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Sign in</span>
            </button>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] min-h-[calc(100dvh-64px)] overflow-hidden">
        <aside className="bg-white border-r border-slate-200">
          <div className="p-4">
            <div className="text-xs font-semibold text-slate-500 tracking-wider">도구 목록</div>
          </div>

          <div className="px-2 pb-6 overflow-y-auto max-h-[calc(100dvh-64px)]">
            <Tree
              root={toolsTree}
              query={query}
              openDirs={openDirs}
              setOpenDirs={setOpenDirs}
              activeId={activeId}
              onSelectTool={(tool) => {
                setActiveId(tool.id);
                navigate(tool.path || '/');
              }}
            />
          </div>
        </aside>

        <main className="p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Navigate to={firstToolPath} replace />} />
              {tools.map((t) => (
                <Route
                  key={t.id}
                  path={t.path}
                  element={
                    <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-6">
                      <t.component />
                    </div>
                  }
                />
              ))}
              <Route path="*" element={<Navigate to={firstToolPath} replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  );
}

export default App;

function Tree(props: {
  root: ToolNode;
  query: string;
  openDirs: Record<string, boolean>;
  setOpenDirs: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  activeId: string | null;
  onSelectTool: (tool: Extract<ToolNode, { type: 'tool' }>) => void;
}) {
  const { root, query, openDirs, setOpenDirs, activeId, onSelectTool } = props;

  const renderNode = (node: ToolNode, depth: number) => {
    if (!nodeMatchesQuery(node, query)) return null;

    if (node.type === 'dir') {
      const isOpen = openDirs[node.id] ?? depth < 2;
      return (
        <div key={node.id} className="mb-1">
          <button
            onClick={() => setOpenDirs((prev) => ({ ...prev, [node.id]: !isOpen }))}
            className="w-full flex items-center justify-between px-3 py-2 text-left rounded-lg hover:bg-slate-50"
            style={{ paddingLeft: 12 + depth * 10 }}
          >
            <span className="text-sm font-semibold text-slate-800 truncate">{node.name}</span>
            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? '' : '-rotate-90'}`} />
          </button>
          {isOpen ? <div className="mt-1">{node.children.map((c) => renderNode(c, depth + 1))}</div> : null}
        </div>
      );
    }

    const isActive = activeId === node.id;
    return (
      <button
        key={node.id}
        onClick={() => onSelectTool(node)}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
          isActive ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'hover:bg-slate-50 text-slate-700'
        }`}
        style={{ paddingLeft: 12 + depth * 10 }}
      >
        <span className="truncate">{node.title}</span>
      </button>
    );
  };

  return <div className="space-y-1">{renderNode(root, 0)}</div>;
}

