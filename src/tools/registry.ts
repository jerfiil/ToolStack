import type { ComponentType } from 'react';
import { toolsRegistrySettings } from './registry.settings';
import { hiddenTools, toolsMenu, type ToolsMenuNode } from './tools.menu';

export type ToolModuleMeta = {
  title: string;
};

export type ToolNode =
  | {
      type: 'dir';
      id: string;
      name: string;
      path: string;
      children: ToolNode[];
    }
  | {
      type: 'tool';
      id: string;
      title: string;
      path: string;
      component: ComponentType;
      sourcePath: string;
    };

type ImportedToolModule = {
  default?: ComponentType;
  toolMeta?: ToolModuleMeta;
};

const normalizePath = (p: string) => p.replace(/\\/g, '/');

const getBaseName = (p: string) => {
  const s = normalizePath(p);
  const parts = s.split('/');
  return parts[parts.length - 1] ?? s;
};

const stripExt = (file: string) => file.replace(/\.[^.]+$/, '');

const labelForDir = (dirName: string) => toolsRegistrySettings.dirLabels[dirName] ?? dirName;

const isHiddenFile = (fileName: string) => toolsRegistrySettings.hiddenFiles.includes(fileName);

type ToolLeafNode = Extract<ToolNode, { type: 'tool' }>;
type DirNode = Extract<ToolNode, { type: 'dir' }>;

const buildMenuTree = (args: {
  node: ToolsMenuNode;
  parentId: string;
  parentPath: string;
  modulesByRel: Map<string, { mod: ImportedToolModule; sourcePath: string; fileName: string }>;
}): ToolNode | null => {
  const { node, parentId, parentPath, modulesByRel } = args;

  if (node.type === 'dir') {
    const id = parentId ? `${parentId}/${node.id}` : node.id;
    const isRootTools = !parentId && node.id === 'tools';
    const path = isRootTools ? '' : `${parentPath}/${node.id}`.replace(/\/+/g, '/');
    const dir: DirNode = { type: 'dir', id, name: node.title, path, children: [] };
    for (const child of node.children) {
      const built = buildMenuTree({ node: child, parentId: id, parentPath: path, modulesByRel });
      if (built) dir.children.push(built);
    }
    // 빈 디렉터리는 숨김
    if (dir.children.length === 0) return null;
    return dir;
  }

  const rel = node.rel;
  if (hiddenTools.includes(rel)) return null;
  const found = modulesByRel.get(rel);
  if (!found) return null;

  const component = found.mod?.default;
  if (!component) return null;

  const titleFromMenu = node.title?.trim();
  const titleFromMeta = found.mod.toolMeta?.title?.trim();
  const title = titleFromMenu || titleFromMeta || stripExt(found.fileName);

  const slug = stripExt(found.fileName);
  const path = `${parentPath}/${slug}`.replace(/\/+/g, '/');
  const leaf: ToolLeafNode = {
    type: 'tool',
    id: `tool:${rel}`,
    title,
    path,
    component,
    sourcePath: found.sourcePath,
  };
  return leaf;
};

export function buildToolsTree(): DirNode {
  // Vite 빌드 시점에 파일 목록을 스캔합니다.
  const toolModules = import.meta.glob<ImportedToolModule>('./**/*.tsx', { eager: true });
  const modulesByRel = new Map<string, { mod: ImportedToolModule; sourcePath: string; fileName: string }>();

  // Tool components
  for (const [rawPath, mod] of Object.entries(toolModules)) {
    const path = normalizePath(rawPath);
    const fileName = getBaseName(path);
    if (isHiddenFile(fileName)) continue;

    // Skip registry/internal files
    if (path.includes('/registry.')) continue;
    if (path.includes('/registry/')) continue;
    if (path.endsWith('/tools.menu.ts')) continue;

    const rel = path.replace(/^\.\//, ''); // ex: test/Foo.tsx
    modulesByRel.set(rel, { mod, sourcePath: path, fileName });
  }

  const built = buildMenuTree({ node: toolsMenu, parentId: '', parentPath: '', modulesByRel });
  if (built && built.type === 'dir') return built;

  // fallback (shouldn't happen)
  return { type: 'dir', id: 'tools', name: labelForDir('tools'), path: '', children: [] };
}

