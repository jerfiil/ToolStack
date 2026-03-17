import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ToolShell } from '../tool-ui';

export const toolMeta = { title: 'SHA512 해시 생성기' };

export default function SHA512Generator() {
  const [input, setInput] = useState('');
  const [hash, setHash] = useState('');
  const [copied, setCopied] = useState(false);

  const generateHash = async (text: string) => {
    if (!text) {
      setHash('');
      return;
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-512', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    setHash(hashHex);
  };

  const handleInputChange = (text: string) => {
    setInput(text);
    generateHash(text);
  };

  const copyToClipboard = async () => {
    if (hash) {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolShell title="SHA512 해시 생성기" description="브라우저 WebCrypto로 SHA-512 해시를 즉시 생성합니다.">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            입력 텍스트
          </label>
          <textarea
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="해시로 변환할 텍스트를 입력하세요..."
            className="w-full h-32 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
        </div>

        {hash && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-700">
                SHA512 해시
              </label>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    복사됨
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    복사
                  </>
                )}
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <code className="text-sm text-slate-800 break-all font-mono">
                {hash}
              </code>
            </div>
            <div className="mt-2 text-xs text-slate-500">
              길이: {hash.length} 문자 (128 hex digits)
            </div>
          </div>
        )}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-blue-900 mb-2">SHA512란?</h3>
          <p className="text-sm text-blue-700 leading-relaxed">
            SHA-512는 암호학적 해시 함수로, 입력 데이터를 512비트(64바이트)의 고정된 길이의 해시 값으로 변환합니다.
            같은 입력은 항상 같은 해시를 생성하며, 해시로부터 원본 데이터를 복원하는 것은 사실상 불가능합니다.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
