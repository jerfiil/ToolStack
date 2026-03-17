import { useState } from 'react';
import { Delete } from 'lucide-react';
import { ToolShell } from '../tool-ui';

export const toolMeta = { title: '계산기' };

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setNewNumber(true);
    }
  };

  const buttons = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
  ];

  return (
    <ToolShell title="계산기" description="사칙연산을 빠르게 계산합니다.">
      <div className="max-w-md mx-auto">
        <div className="bg-slate-900 rounded-lg p-4 mb-4">
          <div className="text-right">
            {operation && (
              <div className="text-slate-400 text-sm mb-1">
                {previousValue} {operation}
              </div>
            )}
            <div className="text-white text-4xl font-light break-all">
              {display}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={handleClear}
            className="col-span-1 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleBackspace}
            className="col-span-1 bg-slate-500 hover:bg-slate-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Delete className="w-5 h-5" />
            Delete
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((row, i) => (
            row.map((btn) => (
              <button
                key={`${i}-${btn}`}
                onClick={() => {
                  if (btn === '=') handleEquals();
                  else if (['+', '-', '×', '÷'].includes(btn)) handleOperation(btn);
                  else if (btn === '.') handleDecimal();
                  else handleNumber(btn);
                }}
                className={`py-4 px-4 rounded-lg font-medium text-lg transition-colors ${
                  btn === '='
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : ['+', '-', '×', '÷'].includes(btn)
                    ? 'bg-slate-600 hover:bg-slate-700 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                } ${btn === '0' ? 'col-span-1' : ''}`}
              >
                {btn}
              </button>
            ))
          ))}
        </div>
      </div>
    </ToolShell>
  );
}
