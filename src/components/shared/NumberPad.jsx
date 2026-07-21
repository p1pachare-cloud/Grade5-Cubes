import React from 'react';

export default function NumberPad({ value = '', onChange, onSubmit, disabled = false }) {
  const handleDigit = (digit) => {
    if (disabled) return;
    if (value.length < 5) {
      onChange(value + digit);
    }
  };

  const handleBackspace = () => {
    if (disabled) return;
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    if (disabled) return;
    onChange('');
  };

  return (
    <div style={{ maxWidth: '300px', margin: '16px auto', textAlign: 'center' }}>
      <div className="num-display">{value || '0'}</div>
      <div className="number-pad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            type="button"
            className="num-key"
            disabled={disabled}
            onClick={() => handleDigit(num.toString())}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          className="num-key"
          disabled={disabled}
          onClick={handleClear}
          style={{ color: '#ef5350' }}
        >
          C
        </button>
        <button
          type="button"
          className="num-key"
          disabled={disabled}
          onClick={() => handleDigit('0')}
        >
          0
        </button>
        <button
          type="button"
          className="num-key"
          disabled={disabled}
          onClick={handleBackspace}
        >
          ⌫
        </button>
      </div>
      {onSubmit && (
        <button
          type="button"
          disabled={disabled || !value}
          onClick={onSubmit}
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '12px' }}
        >
          Check Answer ✓
        </button>
      )}
    </div>
  );
}
