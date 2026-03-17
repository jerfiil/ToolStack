import { useState } from 'react';
import { ToolShell } from '../tool-ui';

export const toolMeta = { title: '글자 수 계산' };

export default function CharacterCounter() {
  const [text, setText] = useState('');

  const totalChars = text.length;
  const charsWithoutSpace = text.replace(/\s/g, '').length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text.trim() ? text.split('\n').length : 0;
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter(p => p.trim()).length : 0;

  return (
    <ToolShell title="글자 수 계산" description="텍스트의 글자/단어/줄/문단 수를 빠르게 확인합니다.">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            텍스트 입력
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="여기에 텍스트를 입력하세요..."
            className="w-full h-40 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-xs text-blue-600 font-medium mb-1">전체 글자</div>
            <div className="text-3xl font-bold text-blue-700">{totalChars}</div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-xs text-green-600 font-medium mb-1">공백 제외</div>
            <div className="text-3xl font-bold text-green-700">{charsWithoutSpace}</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="text-xs text-purple-600 font-medium mb-1">단어</div>
            <div className="text-3xl font-bold text-purple-700">{words}</div>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="text-xs text-orange-600 font-medium mb-1">줄</div>
            <div className="text-3xl font-bold text-orange-700">{lines}</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="text-xs text-red-600 font-medium mb-1">문단</div>
            <div className="text-3xl font-bold text-red-700">{paragraphs}</div>
          </div>
        </div>

        {text && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <h3 className="font-medium text-slate-700 mb-3">미리보기</h3>
            <div className="bg-white border border-slate-300 rounded p-3 max-h-32 overflow-y-auto">
              <p className="text-slate-600 text-sm whitespace-pre-wrap">
                {text}
              </p>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}
