import React, { useState } from 'react';
import { Check, CheckCircle2, Download, Trash2, WifiOff } from 'lucide-react';
import { LanguageId, UserProgress } from '../types';
import { PRICING_TIERS } from '../data/careerAndCommunity';
import { LANGUAGE_TRACKS } from '../data/curriculum';

interface PricingAndOfflineSectionProps {
  progress: UserProgress;
  offlineStudyMode: boolean;
  onSelectPlan: (planId: 'starter' | 'pro' | 'team') => void;
  onDownloadPack: (lang: LanguageId) => void;
  onRemovePack: (lang: LanguageId) => void;
  onToggleOfflineStudyMode: () => void;
}

export const PricingAndOfflineSection: React.FC<PricingAndOfflineSectionProps> = ({
  progress,
  offlineStudyMode,
  onSelectPlan,
  onDownloadPack,
  onRemovePack,
  onToggleOfflineStudyMode,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Pricing Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Plans & Offline Resource Vault
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Pricing Tiers & Offline Learning
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Unlock unlimited AI bug diagnostics, Staff-level architecture labs, and full offline language pack synchronization.
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('annual')}
            className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              billingCycle === 'annual'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {/* Pricing Tier Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const price =
            billingCycle === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
          const isCurrent = progress.activePlan === tier.id;

          return (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                tier.highlighted
                  ? 'border-blue-600 bg-white dark:border-blue-500 dark:bg-slate-900'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {tier.audience}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-50">
                  {tier.name}
                </h2>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
                    ${price}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {tier.id === 'team' ? '/ seat / month' : '/ month'}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  {tier.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs dark:border-slate-800">
                  {tier.limits.map((lim) => (
                    <div key={lim.label} className="flex items-center justify-between gap-3">
                      <dt className="text-slate-500 dark:text-slate-400">{lim.label}</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">
                        {lim.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(tier.id)}
                className={`mt-7 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isCurrent
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : tier.highlighted
                    ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                    : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700'
                }`}
              >
                {isCurrent ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Active Plan
                  </>
                ) : (
                  tier.ctaLabel
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Offline Study Mode & Local Language Pack Manager */}
      <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
              Offline Remote Study Packs
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Cache language lessons, starter code, and test suites locally in your browser so you can practice on flights, trains, or low-connectivity networks.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleOfflineStudyMode}
            className={`inline-flex items-center gap-2 self-start whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              offlineStudyMode
                ? 'bg-amber-600 text-white hover:bg-amber-700'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
            }`}
          >
            <WifiOff className="h-4 w-4" aria-hidden="true" />
            {offlineStudyMode ? 'Exit Offline Study Mode' : 'Test Offline Study Mode'}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LANGUAGE_TRACKS.map((track) => {
            const cached = progress.cachedLanguages.includes(track.id);
            return (
              <div
                key={track.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                    {track.name} Pack
                  </p>
                  <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {track.packSizeKb} KB · {cached ? 'Cached locally' : 'Cloud only'}
                  </p>
                </div>

                {cached ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Ready
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemovePack(track.id)}
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                      aria-label={`Remove offline cache for ${track.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onDownloadPack(track.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
