export type ToolsRegistrySettings = {
  /**
   * 디렉터리 표시명 매핑.
   * 예) { test: '테스트' } -> src/tools/test/... 는 사이드바에 "테스트"로 표시
   */
  dirLabels: Record<string, string>;
  /**
   * 특정 디렉터리를 목록에서 숨김 처리.
   * 예) ['__internal__']
   */
  hiddenDirs: string[];
  /**
   * 파일(확장자 포함) 단위로 숨김 처리.
   * 예) ['README.tst']
   */
  hiddenFiles: string[];
};

export const toolsRegistrySettings: ToolsRegistrySettings = {
  dirLabels: {
  },
  // 메뉴 트리(폴더 노출)는 사용하지 않습니다. tools.menu.ts에서만 관리합니다.
  hiddenDirs: ['registry', 'test'],
  hiddenFiles: [],
};

