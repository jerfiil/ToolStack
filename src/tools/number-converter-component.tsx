import { useMemo, useState } from 'react';
import { Binary, Copy, Check } from 'lucide-react';
import { FieldLabel, Panel, PillButton, TextInput, ToolShell } from '../tool-ui';

export const toolMeta = { title: '진법 변환기' };

export function NumberConverterComponent() {
  const [inputValue, setInputValue] = useState('');
  const [fromBase, setFromBase] = useState('10');
  const [results, setResults] = useState<Record<string, string>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const bases = [
    { value: '2', label: '2진수 (Binary)', chars: '01' },
    { value: '8', label: '8진수 (Octal)', chars: '01234567' },
    { value: '10', label: '10진수 (Decimal)', chars: '0123456789' },
    { value: '16', label: '16진수 (Hexadecimal)', chars: '0123456789ABCDEF' },
    { value: '32', label: '32진수', chars: '0123456789ABCDEFGHIJKLMNOPQRSTUV' },
  ];

  const baseCharsByValue = useMemo(() => {
    const map = new Map<string, string>();
    bases.forEach((b) => map.set(b.value, b.chars));
    return map;
  }, []);

  const normalizeInput = (raw: string) => raw.trim().replace(/\s+/g, '').toUpperCase();

  const isValidInput = (raw: string, base: string) => {
    const value = normalizeInput(raw);
    if (!value) return true;

    const validChars = baseCharsByValue.get(base) ?? '';
    let s = value;
    if (s.startsWith('-')) s = s.slice(1);

    if (!s) return false;
    return s.split('').every((ch: string) => validChars.includes(ch));
  };

  const parseToBigInt = (raw: string, base: number) => {
    const value = normalizeInput(raw);
    if (!value) throw new Error('empty');

    let negative = false;
    let s = value;
    if (s.startsWith('-')) {
      negative = true;
      s = s.slice(1);
    }
    if (!s) throw new Error('invalid');

    const digits = (baseCharsByValue.get(String(base)) ?? '').toUpperCase();
    if (!digits) throw new Error('invalid_base');

    let acc = 0n;
    const b = BigInt(base);
    for (const ch of s) {
      const idx = digits.indexOf(ch);
      if (idx < 0) throw new Error('invalid');
      acc = acc * b + BigInt(idx);
    }

    return negative ? -acc : acc;
  };

  const formatBinaryNibbles = (bin: string) => {
    const s = bin.replace(/\s+/g, '');
    if (!s) return s;
    const negative = s.startsWith('-');
    const payload = negative ? s.slice(1) : s;
    const grouped = payload.replace(/(.{4})/g, '$1 ').trim();
    return negative ? `-${grouped}` : grouped;
  };

  const convertNumber = () => {
    const base = Number.parseInt(fromBase, 10);
    if (!Number.isFinite(base) || base < 2 || base > 32) {
      setResults({ error: '지원하지 않는 진법입니다.' });
      return;
    }
    if (!inputValue.trim()) return;
    if (!isValidInput(inputValue, fromBase)) {
      setResults({ error: '올바르지 않은 숫자 형식입니다.' });
      return;
    }

    try {
      const decimalValue = parseToBigInt(inputValue, base);

      const newResults: Record<string, string> = {};
      bases.forEach((b) => {
        if (b.value !== fromBase) {
          newResults[b.value] = decimalValue.toString(Number.parseInt(b.value, 10)).toUpperCase();
        }
      });

      newResults.decimal = decimalValue.toString(10);
      newResults.binary_formatted = formatBinaryNibbles(decimalValue.toString(2));
      newResults.hex_formatted = `0x${decimalValue.toString(16).toUpperCase()}`;

      setResults(newResults);
    } catch {
      setResults({ error: '변환 중 오류가 발생했습니다.' });
    }
  };

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // ignore (clipboard may be blocked)
    }
  };

  return (
    <ToolShell
      title="진법 변환기"
      description="2/8/10/16/32진수 간 변환을 수행합니다. (공백/소문자 입력 가능, 음수 지원)"
      right={<Binary className="w-5 h-5 text-slate-500" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Input">
          <div className="space-y-4">
            <div className="space-y-2">
              <FieldLabel>입력 진법</FieldLabel>
              <select
                value={fromBase}
                onChange={(e) => setFromBase(e.target.value)}
                className="w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-slate-300"
              >
                {bases.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <FieldLabel>숫자 입력</FieldLabel>
              <TextInput
                placeholder={`${fromBase}진수 숫자를 입력하세요 (예: -1A, 1010, 777)`}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') convertNumber();
                }}
                className={[
                  'font-mono',
                  !isValidInput(inputValue, fromBase) && inputValue.trim() ? 'border-red-400' : '',
                ].join(' ')}
              />
              {!isValidInput(inputValue, fromBase) && inputValue.trim() && (
                <p className="text-sm text-red-600">올바르지 않은 {fromBase}진수 형식입니다.</p>
              )}
            </div>

            <PillButton
              variant="primary"
              onClick={convertNumber}
              disabled={!inputValue.trim() || !isValidInput(inputValue, fromBase)}
              className="w-full"
            >
              변환하기
              <span className="ml-1">{">"}</span>
            </PillButton>
          </div>
        </Panel>

        <Panel title="Output">
          {results.error ? (
            <div className="p-4 border border-red-200 rounded-xl bg-red-50 text-red-700">{results.error}</div>
          ) : Object.keys(results).length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-end justify-between gap-3">
                <div className="text-sm font-semibold text-slate-800">변환 결과</div>
                {results.decimal ? (
                  <div className="text-xs text-slate-500">
                    10진수: <span className="font-mono">{results.decimal}</span>
                  </div>
                ) : null}
              </div>

              {bases.map((b) => {
                if (b.value === fromBase || !results[b.value]) return null;
                const key = `base-${b.value}`;
                return (
                  <div
                    key={b.value}
                    className="flex items-center justify-between gap-3 p-4 border border-slate-200 rounded-xl bg-white"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-700">{b.label}</div>
                      <div className="font-mono text-slate-900 break-all">{results[b.value]}</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(results[b.value], key)}
                      className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700"
                      aria-label={`${b.label} 복사`}
                    >
                      {copiedKey === key ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span className="text-sm">{copiedKey === key ? '복사됨' : '복사'}</span>
                    </button>
                  </div>
                );
              })}

              {results.binary_formatted && fromBase !== '2' && (
                <div className="flex items-center justify-between gap-3 p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-700">2진수 (4bit 포맷)</div>
                    <div className="font-mono text-slate-900 break-all">{results.binary_formatted}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(results.binary_formatted, 'binary-formatted')}
                    className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 hover:bg-white text-slate-700"
                    aria-label="2진수 (포맷) 복사"
                  >
                    {copiedKey === 'binary-formatted' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span className="text-sm">{copiedKey === 'binary-formatted' ? '복사됨' : '복사'}</span>
                  </button>
                </div>
              )}

              {results.hex_formatted && fromBase !== '16' && (
                <div className="flex items-center justify-between gap-3 p-4 border border-slate-200 rounded-xl bg-slate-50">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-700">16진수 (0x)</div>
                    <div className="font-mono text-slate-900 break-all">{results.hex_formatted}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(results.hex_formatted, 'hex-formatted')}
                    className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 hover:bg-white text-slate-700"
                    aria-label="16진수 (0x) 복사"
                  >
                    {copiedKey === 'hex-formatted' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span className="text-sm">{copiedKey === 'hex-formatted' ? '복사됨' : '복사'}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-sm text-slate-500">입력값을 넣고 “변환하기”를 누르면 결과가 표시됩니다.</div>
          )}
        </Panel>
      </div>
    </ToolShell>
  );
}

export default NumberConverterComponent;
