"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatMoney, SITE_CONFIG, toIndicativeBDT } from "@/lib/content";
import { ArrowUpRightIcon, CalculatorIcon } from "@/components/Icons";

type CountryChoice = "India" | "Malaysia";
type HousingTier = "hostel" | "shared" | "studio";
type LifestyleTier = "modest" | "balanced" | "comfortable";

const PRESETS = {
  India: {
    currency: "INR" as const,
    tuitionMin: 100000,
    tuitionMax: 1200000,
    tuitionStep: 25000,
    defaultTuition: 350000,
    housingMonthly: { hostel: 7500, shared: 12500, studio: 22000 },
    livingMonthly: { modest: 7000, balanced: 11000, comfortable: 17000 },
    flightAndVisaBDT: 38000,
  },
  Malaysia: {
    currency: "MYR" as const,
    tuitionMin: 12000,
    tuitionMax: 65000,
    tuitionStep: 1000,
    defaultTuition: 28000,
    housingMonthly: { hostel: 650, shared: 950, studio: 1650 },
    livingMonthly: { modest: 650, balanced: 950, comfortable: 1450 },
    flightAndVisaBDT: 98000,
  },
};

export default function BudgetCalculatorClient() {
  const [country, setCountry] = useState<CountryChoice>("Malaysia");
  const [annualTuition, setAnnualTuition] = useState(
    PRESETS.Malaysia.defaultTuition
  );
  const [years, setYears] = useState(3);
  const [housing, setHousing] = useState<HousingTier>("shared");
  const [lifestyle, setLifestyle] = useState<LifestyleTier>("balanced");
  const [scholarshipPct, setScholarshipPct] = useState(0);

  const preset = PRESETS[country];

  function switchCountry(next: CountryChoice) {
    setCountry(next);
    setAnnualTuition(PRESETS[next].defaultTuition);
    setYears(next === "India" ? 4 : 3);
  }

  const calc = useMemo(() => {
    const netTuitionLocal = Math.round(
      annualTuition * (1 - scholarshipPct / 100)
    );
    const monthlyLocal =
      preset.housingMonthly[housing] + preset.livingMonthly[lifestyle];
    const annualLivingLocal = monthlyLocal * 12;
    const annualTotalLocal = netTuitionLocal + annualLivingLocal;

    const annualTuitionBDT = toIndicativeBDT(netTuitionLocal, preset.currency);
    const annualLivingBDT = toIndicativeBDT(annualLivingLocal, preset.currency);
    const annualTotalBDT = annualTuitionBDT + annualLivingBDT;
    const fullDegreeBDT = annualTotalBDT * years + preset.flightAndVisaBDT;

    return {
      netTuitionLocal,
      monthlyLocal,
      annualLivingLocal,
      annualTotalLocal,
      annualTuitionBDT,
      annualLivingBDT,
      annualTotalBDT,
      fullDegreeBDT,
      setupBDT: preset.flightAndVisaBDT,
    };
  }, [annualTuition, housing, lifestyle, preset, scholarshipPct, years]);

  const consultTopic = `Budget plan (${country}, ${years} yrs): ~${formatMoney(
    calc.annualTotalBDT,
    "BDT"
  )}/yr (${formatMoney(calc.netTuitionLocal, preset.currency)} tuition after ${scholarshipPct}% waiver)`;

  return (
    <div className="calc-grid">
      <div className="surface-card">
        <div className="calc-toggle" role="group" aria-label="Select destination">
          <button
            type="button"
            className={country === "India" ? "is-active" : ""}
            onClick={() => switchCountry("India")}
          >
            India (INR ₹)
          </button>
          <button
            type="button"
            className={country === "Malaysia" ? "is-active" : ""}
            onClick={() => switchCountry("Malaysia")}
          >
            Malaysia (MYR RM)
          </button>
        </div>

        <div className="calc-controls">
          <div className="calc-control">
            <div className="calc-control__label">
              <label htmlFor="calc-tuition">Annual Tuition ({preset.currency})</label>
              <strong>{formatMoney(annualTuition, preset.currency)}</strong>
            </div>
            <input
              id="calc-tuition"
              type="range"
              min={preset.tuitionMin}
              max={preset.tuitionMax}
              step={preset.tuitionStep}
              value={annualTuition}
              onChange={(e) => setAnnualTuition(Number(e.target.value))}
            />
            <div className="calc-range-ends">
              <span>{formatMoney(preset.tuitionMin, preset.currency)} (Public)</span>
              <span>{formatMoney(preset.tuitionMax, preset.currency)} (Premium / Branch)</span>
            </div>
          </div>

          <div className="calc-control">
            <div className="calc-control__label">
              <label htmlFor="calc-waiver">Scholarship / SAARC Waiver (%)</label>
              <strong>{scholarshipPct}%</strong>
            </div>
            <input
              id="calc-waiver"
              type="range"
              min={0}
              max={100}
              step={5}
              value={scholarshipPct}
              onChange={(e) => setScholarshipPct(Number(e.target.value))}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="calc-years">Program Duration</label>
              <select
                id="calc-years"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              >
                <option value={1}>1 year (Foundation / MSc)</option>
                <option value={2}>2 years (Master&apos;s / MBA)</option>
                <option value={3}>3 years (Honours Degree)</option>
                <option value={4}>4 years (B.Tech / Engineering)</option>
                <option value={5}>5 years (MBBS / Architecture / Law)</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="calc-housing">Accommodation Type</label>
              <select
                id="calc-housing"
                value={housing}
                onChange={(e) => setHousing(e.target.value as HousingTier)}
              >
                <option value="hostel">
                  University Hostel ({formatMoney(preset.housingMonthly.hostel, preset.currency)}/mo)
                </option>
                <option value="shared">
                  Shared Student Apartment ({formatMoney(preset.housingMonthly.shared, preset.currency)}/mo)
                </option>
                <option value="studio">
                  Private Single Studio ({formatMoney(preset.housingMonthly.studio, preset.currency)}/mo)
                </option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="calc-life">Monthly Food, Transit &amp; Personal Spending</label>
            <select
              id="calc-life"
              value={lifestyle}
              onChange={(e) => setLifestyle(e.target.value as LifestyleTier)}
            >
              <option value="modest">
                Modest / Home-cooked ({formatMoney(preset.livingMonthly.modest, preset.currency)}/mo)
              </option>
              <option value="balanced">
                Balanced Student Lifestyle ({formatMoney(preset.livingMonthly.balanced, preset.currency)}/mo)
              </option>
              <option value="comfortable">
                Comfortable Metro Living ({formatMoney(preset.livingMonthly.comfortable, preset.currency)}/mo)
              </option>
            </select>
          </div>
        </div>
      </div>

      <aside className="calc-summary">
        <div className="calc-summary__head">
          <CalculatorIcon size={18} />
          <span>Estimated Study Budget ({country})</span>
        </div>

        <div className="calc-big-metric">
          <span>Estimated Annual Cost (BDT)</span>
          <strong>{formatMoney(calc.annualTotalBDT, "BDT")}</strong>
          <small>
            {formatMoney(calc.annualTotalLocal, preset.currency)} / year ·{" "}
            {formatMoney(calc.monthlyLocal, preset.currency)}/mo living
          </small>
        </div>

        <dl className="calc-breakdown">
          <div>
            <dt>Net Annual Tuition</dt>
            <dd>
              {formatMoney(calc.annualTuitionBDT, "BDT")}{" "}
              <span>({formatMoney(calc.netTuitionLocal, preset.currency)})</span>
            </dd>
          </div>
          <div>
            <dt>Annual Living (12 months)</dt>
            <dd>
              {formatMoney(calc.annualLivingBDT, "BDT")}{" "}
              <span>({formatMoney(calc.annualLivingLocal, preset.currency)})</span>
            </dd>
          </div>
          <div>
            <dt>One-Time Visa, EMGS / IVAC &amp; Flight (est.)</dt>
            <dd>{formatMoney(calc.setupBDT, "BDT")}</dd>
          </div>
          <div className="calc-breakdown__total">
            <dt>Estimated Full {years}-Year Total</dt>
            <dd>{formatMoney(calc.fullDegreeBDT, "BDT")}</dd>
          </div>
        </dl>

        <p className="calc-rate-note">
          Reference rate: 1 {preset.currency} ≈ ৳
          {SITE_CONFIG.exchangeRatesToBDT[preset.currency]} BDT (
          {SITE_CONFIG.exchangeRatesToBDT.asOf}).
        </p>

        <div className="calc-actions">
          <Link
            className="button button-light"
            href={`/book-consultation?topic=${encodeURIComponent(consultTopic)}`}
          >
            Review this budget with an advisor <ArrowUpRightIcon size={15} />
          </Link>
          <Link
            className="text-link"
            href={`/courses?country=${country}&sort=tuition-asc`}
            style={{ color: "var(--lime)" }}
          >
            See {country} courses sorted by tuition →
          </Link>
        </div>
      </aside>
    </div>
  );
}
