import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../utils/format';

export default function CreditCalculator({ compact = false }) {
  const { cars, currency, t, setSelectedCar } = useApp();
  const [selectedId, setSelectedId] = useState(cars[1]?.id || cars[0]?.id || '');
  const [downPercent, setDownPercent] = useState(30);
  const [termMonths, setTermMonths] = useState(48);
  const [annualRate, setAnnualRate] = useState(14);

  const activeCar = useMemo(
    () => cars.find((c) => c.id === selectedId) || cars[0],
    [cars, selectedId]
  );

  const calc = useMemo(() => {
    const price = activeCar?.price || 200000;
    const downPayment = (price * downPercent) / 100;
    const principal = price - downPayment;
    const monthlyRate = annualRate / 100 / 12;
    const monthly =
      monthlyRate === 0
        ? principal / termMonths
        : (principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
          (Math.pow(1 + monthlyRate, termMonths) - 1);
    const totalPayable = monthly * termMonths + downPayment;
    const totalInterest = totalPayable - price;
    return { price, downPayment, principal, monthly, totalPayable, totalInterest };
  }, [activeCar, downPercent, termMonths, annualRate]);

  return (
    <div className={`calculator-shell ${compact ? 'compact' : ''}`}>
      <div className="calc-controls">
        <div className="form-field">
          <label>{t.calc.carSelect}</label>
          <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
            {cars.map((car) => (
              <option key={car.id} value={car.id}>
                {car.brand} {car.model} — {formatPrice(car.price, currency)}
              </option>
            ))}
          </select>
        </div>

        <div className="slider-field">
          <div className="slider-label-row">
            <span>{t.calc.downPayment} ({downPercent}%)</span>
            <strong>{formatPrice(Math.round(calc.downPayment), currency)}</strong>
          </div>
          <input
            type="range"
            min={10}
            max={70}
            step={5}
            value={downPercent}
            onChange={(e) => setDownPercent(Number(e.target.value))}
          />
        </div>

        <div className="slider-field">
          <div className="slider-label-row">
            <span>{t.calc.term}</span>
            <strong>{termMonths} {t.calc.months}</strong>
          </div>
          <input
            type="range"
            min={12}
            max={72}
            step={6}
            value={termMonths}
            onChange={(e) => setTermMonths(Number(e.target.value))}
          />
        </div>

        <div className="slider-field">
          <div className="slider-label-row">
            <span>{t.calc.interestRate}</span>
            <strong>{annualRate}%</strong>
          </div>
          <input
            type="range"
            min={6}
            max={26}
            step={1}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="calc-summary">
        <div className="calc-badge">
          <Calculator size={16} />
          <span>{activeCar?.brand} {activeCar?.model}</span>
        </div>

        <div className="calc-monthly-display">
          <span>{t.calc.monthlyPayment}</span>
          <strong>{formatPrice(Math.round(calc.monthly), currency)}</strong>
        </div>

        <div className="calc-breakdown">
          <div>
            <span>{t.calc.carPrice}</span>
            <strong>{formatPrice(Math.round(calc.price), currency)}</strong>
          </div>
          <div>
            <span>{t.calc.loanAmount}</span>
            <strong>{formatPrice(Math.round(calc.principal), currency)}</strong>
          </div>
          <div>
            <span>{t.calc.totalInterest}</span>
            <strong>{formatPrice(Math.round(calc.totalInterest), currency)}</strong>
          </div>
          <div className="calc-total-row">
            <span>{t.calc.totalPayable}</span>
            <strong>{formatPrice(Math.round(calc.totalPayable), currency)}</strong>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary full-width"
          onClick={() => activeCar && setSelectedCar(activeCar)}
        >
          <span>{t.calc.applyBtn}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
