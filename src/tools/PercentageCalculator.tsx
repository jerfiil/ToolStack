import { useState } from 'react';
import { ToolShell } from '../tool-ui';

export const toolMeta = { title: '퍼센트 계산기' };

export default function PercentageCalculator() {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [percentage, setPercentage] = useState('');

  const calculatePercentageOf = () => {
    const num = parseFloat(value1);
    const total = parseFloat(value2);
    if (!isNaN(num) && !isNaN(total) && total !== 0) {
      return ((num / total) * 100).toFixed(2);
    }
    return null;
  };

  const calculateValueFromPercentage = () => {
    const total = parseFloat(value1);
    const pct = parseFloat(percentage);
    if (!isNaN(total) && !isNaN(pct)) {
      return ((total * pct) / 100).toFixed(2);
    }
    return null;
  };

  const calculatePercentageIncrease = () => {
    const original = parseFloat(value1);
    const newVal = parseFloat(value2);
    if (!isNaN(original) && !isNaN(newVal) && original !== 0) {
      return (((newVal - original) / original) * 100).toFixed(2);
    }
    return null;
  };

  const percentageOf = calculatePercentageOf();
  const valueFromPercentage = calculateValueFromPercentage();
  const percentageChange = calculatePercentageIncrease();

  return (
    <ToolShell title="퍼센트 계산기" description="비율/값/증감률을 한 번에 계산합니다.">
      <div className="space-y-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-4">비율 계산</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">숫자</label>
              <input
                type="number"
                value={value1}
                onChange={(e) => setValue1(e.target.value)}
                placeholder="예: 25"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blue-700 mb-2">전체</label>
              <input
                type="number"
                value={value2}
                onChange={(e) => setValue2(e.target.value)}
                placeholder="예: 100"
                className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-300">
              <div className="text-xs text-blue-600 mb-1">결과</div>
              <div className="text-2xl font-bold text-blue-700">
                {percentageOf !== null ? `${percentageOf}%` : '-'}
              </div>
            </div>
          </div>
          {percentageOf !== null && (
            <p className="mt-3 text-sm text-blue-700">
              {value1}은(는) {value2}의 {percentageOf}%입니다
            </p>
          )}
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <h3 className="font-semibold text-green-900 mb-4">퍼센트 값 계산</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-green-700 mb-2">전체 값</label>
              <input
                type="number"
                value={value1}
                onChange={(e) => setValue1(e.target.value)}
                placeholder="예: 200"
                className="w-full px-4 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-green-700 mb-2">퍼센트 (%)</label>
              <input
                type="number"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
                placeholder="예: 15"
                className="w-full px-4 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div className="bg-white rounded-lg p-4 border border-green-300">
              <div className="text-xs text-green-600 mb-1">결과</div>
              <div className="text-2xl font-bold text-green-700">
                {valueFromPercentage !== null ? valueFromPercentage : '-'}
              </div>
            </div>
          </div>
          {valueFromPercentage !== null && (
            <p className="mt-3 text-sm text-green-700">
              {value1}의 {percentage}%는 {valueFromPercentage}입니다
            </p>
          )}
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
          <h3 className="font-semibold text-orange-900 mb-4">증감률 계산</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">이전 값</label>
              <input
                type="number"
                value={value1}
                onChange={(e) => setValue1(e.target.value)}
                placeholder="예: 100"
                className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-orange-700 mb-2">현재 값</label>
              <input
                type="number"
                value={value2}
                onChange={(e) => setValue2(e.target.value)}
                placeholder="예: 150"
                className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            <div className="bg-white rounded-lg p-4 border border-orange-300">
              <div className="text-xs text-orange-600 mb-1">증감률</div>
              <div className="text-2xl font-bold text-orange-700">
                {percentageChange !== null ? (
                  <span className={parseFloat(percentageChange) >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {parseFloat(percentageChange) >= 0 ? '+' : ''}{percentageChange}%
                  </span>
                ) : '-'}
              </div>
            </div>
          </div>
          {percentageChange !== null && (
            <p className="mt-3 text-sm text-orange-700">
              {value1}에서 {value2}로 {parseFloat(percentageChange) >= 0 ? '증가' : '감소'}했습니다
              ({parseFloat(percentageChange) >= 0 ? '+' : ''}{percentageChange}%)
            </p>
          )}
        </div>
      </div>
    </ToolShell>
  );
}
