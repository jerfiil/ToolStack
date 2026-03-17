"use client"

/**
 * 사이드바(메뉴)에서 보여줄 "메뉴/하위메뉴/툴" 구조를 한 곳에서 관리합니다.
 * 여기 정의된 것만 메뉴에 표시됩니다. (폴더 자동 스캔 없음)
 */

export type ToolsMenuNode =
  | {
      type: "dir"
      /**
       * 디렉터리(하위메뉴) id: 같은 부모 아래에서만 유니크하면 됩니다.
       * URL/키로 쓰일 수 있으니 영문/숫자/대시 추천.
       */
      id: string
      title: string
      children: ToolsMenuNode[]
    }
  | {
      type: "tool"
      /**
       * `src/tools/` 기준 상대 경로 (확장자 포함)
       * 예) `url-encoder-decoder-component.tsx`
       */
      rel: string
      title: string
    }

export const toolsMenu: Extract<ToolsMenuNode, { type: "dir" }> = {
  type: "dir",
  id: "tools",
  title: "도구",
  children: [
    {
      type: "dir",
      id: "encode",
      title: "인코딩",
      children: [
        { type: "tool", rel: "url-encoder-decoder-component.tsx", title: "URL Encoder / Decoder" },
      ],
    },
    {
      type: "dir",
      id: "hash",
      title: "해시",
      children: [
        { type: "tool", rel: "md5-encrypt-decrypt-component.tsx", title: "MD5 Encrypt/Decrypt" },
        { type: "tool", rel: "sha1-encrypt-decrypt-component.tsx", title: "SHA1 Encrypt/Decrypt" },
        { type: "tool", rel: "sha224-encrypt-decrypt-component.tsx", title: "SHA224 Encrypt/Decrypt" },
        { type: "tool", rel: "sha256-encrypt-decrypt-component.tsx", title: "SHA256 Encrypt/Decrypt" },
        { type: "tool", rel: "sha384-encrypt-decrypt-component.tsx", title: "SHA384 Encrypt/Decrypt" },
        { type: "tool", rel: "sha512-encrypt-decrypt-component.tsx", title: "SHA512 Encrypt/Decrypt" },
        { type: "tool", rel: "SHA512Generator.tsx", title: "SHA512 해시 생성기" },
      ],
    },
    {
      type: "dir",
      id: "calculators",
      title: "계산/변환",
      children: [
        { type: "tool", rel: "bmi-calculator-component.tsx", title: "BMI 계산기" },
        { type: "tool", rel: "date-calculator-component.tsx", title: "날짜 계산기" },
        { type: "tool", rel: "PercentageCalculator.tsx", title: "퍼센트 계산기" },
        { type: "tool", rel: "number-converter-component.tsx", title: "진법 변환기" },
        { type: "tool", rel: "Calculator.tsx", title: "계산기" },
      ],
    },
    {
      type: "dir",
      id: "text",
      title: "텍스트/유틸",
      children: [
        { type: "tool", rel: "color-palette-component.tsx", title: "색상 도구" },
        { type: "tool", rel: "password-generator-component.tsx", title: "비밀번호 생성기" },
        { type: "tool", rel: "CharacterCounter.tsx", title: "글자 수 계산" },
      ],
    },
  ],
}

/**
 * 메뉴에서 숨기고 싶은 툴이 있으면 여기에 추가하세요.
 */
export const hiddenTools: string[] = []

