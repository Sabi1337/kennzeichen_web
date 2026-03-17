import React from 'react';
import { useTranslations } from 'next-intl';

const iconSize = 'h-7 w-7 shrink-0';
const diagramIconClass = 'mx-auto mb-3 h-9 w-9 shrink-0 text-sage-600';
const specIcons: Record<string, React.ReactNode> = {
  architecture: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M4 5h6v6H4zM14 5h6v6h-6zM4 13h6v6H4zM14 13h6v6h-6z" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M2 8h3l2-2h6l2 2h3v10H2z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  ),
  radar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h4M18 12h4M12 2v4M12 18v4" />
    </svg>
  ),
  processing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M12 2v4l2 2-2 2v4M4 12h4l2-2-2-2H4M20 12h-4l-2-2 2-2h4M12 22v-4l-2-2 2-2v-4" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M10 13h4M10 17h4M10 9h4" />
      <path d="M6 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M8 3v2M16 3v2M12 3v2" />
    </svg>
  ),
  deployment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  hardware: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={iconSize}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6M9 13h6M9 17h4" />
    </svg>
  ),
};

export default function TechnicalSpecs() {
  const t = useTranslations('techSpecs');

  const specs = [
    { key: 'architecture' },
    { key: 'camera' },
    { key: 'radar' },
    { key: 'processing' },
    { key: 'database' },
    { key: 'api' },
    { key: 'deployment' },
    { key: 'hardware' },
  ];

  return (
    <section id="technical-specs" className="relative overflow-hidden py-20 sm:py-28 scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-[#f0f4ef] via-white to-sage-50/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(120,140,120,0.08),transparent_50%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header — center */}
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sage-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl">
            {t('title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('subtitle')}
          </p>
        </header>

        {/* Spec cards — center-aligned grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec) => (
            <div
              key={spec.key}
              className="group flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white/90 p-6 text-center shadow-[0_4px_24px_-8px_rgba(0,0,0,0.06)] backdrop-blur-sm transition-all hover:border-sage-200 hover:shadow-[0_20px_50px_-20px_rgba(36,49,38,0.12)] sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-100 text-sage-700 transition-colors group-hover:bg-sage-200/80">
                {specIcons[spec.key]}
              </div>
              <h3 className="text-sm font-semibold tracking-[-0.02em] text-primary sm:text-base">
                {t(`${spec.key}Title`)}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {t(`${spec.key}Desc`)}
              </p>
            </div>
          ))}
        </div>

        {/* System-Architektur — überarbeitetes Premium-Diagramm */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-b from-white via-slate-50/40 to-sage-50/50 p-6 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)] sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(200,215,202,0.12),transparent_60%)]" aria-hidden="true" />
          <div className="relative mb-8 flex flex-col items-center gap-1 sm:mb-12">
            <h3 className="text-center text-base font-semibold uppercase tracking-[0.22em] text-sage-600">
              System-Architektur
            </h3>
            <p className="text-center text-sm text-slate-500">
              Datenfluss von Sensoren bis Integration
            </p>
            <div className="mt-3 h-px w-12 rounded-full bg-sage-300/60" aria-hidden="true" />
          </div>
          <div className="relative mx-auto w-full max-w-4xl">
            <svg viewBox="0 0 800 540" className="w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="edgeFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f5f7f4" />
                  <stop offset="40%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#eef2ed" />
                </linearGradient>
                <linearGradient id="edgeBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9faf9d" />
                  <stop offset="100%" stopColor="#667a68" />
                </linearGradient>
                <linearGradient id="connectorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b8c6b8" />
                  <stop offset="100%" stopColor="#7b907d" />
                </linearGradient>
                <linearGradient id="nodeFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#fafbf9" />
                </linearGradient>
                <filter id="edgeGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                  <feFlood floodColor="#667a68" floodOpacity="0.12" result="color" />
                  <feComposite in="color" in2="blur" operator="in" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="nodeShadow" x="-10%" y="-5%" width="120%" height="115%">
                  <feDropShadow dx="0" dy="2" stdDeviation="6" floodOpacity="0.06" floodColor="#243126" />
                </filter>
              </defs>

              {/* Verbindungslinien — weiche S-Kurven */}
              <g stroke="url(#connectorGrad)" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.85">
                <path d="M 210 146 C 210 168 340 168 340 188" />
                <path d="M 590 146 C 590 168 460 168 460 188" />
                <path d="M 340 320 C 275 368 210 382 210 398" />
                <path d="M 460 320 C 525 368 590 382 590 398" />
              </g>
              <circle cx="272" cy="165" r="4" fill="#7b907d" opacity="0.9" />
              <circle cx="528" cy="165" r="4" fill="#7b907d" opacity="0.9" />
              <circle cx="272" cy="355" r="4" fill="#7b907d" opacity="0.9" />
              <circle cx="528" cy="355" r="4" fill="#7b907d" opacity="0.9" />

              {/* IP-Kamera */}
              <g filter="url(#nodeShadow)">
                <rect x="100" y="28" width="220" height="118" rx="18" fill="url(#nodeFill)" stroke="#dde5dc" strokeWidth="1.5" />
                <g transform="translate(210, 72)" stroke="#526553" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <rect x="-14" y="-4" width="28" height="20" rx="3" />
                  <path d="M-6-4V-8h4v4M6-4V-8h-4v4" />
                  <circle cx="0" cy="6" r="5" />
                  <circle cx="10" cy="-1" r="1.5" fill="#526553" />
                </g>
                <text x="210" y="112" textAnchor="middle" fill="#243126" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, fontWeight: 600 }}>IP-Kamera</text>
                <text x="210" y="130" textAnchor="middle" fill="#64748b" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11 }}>RTSP Stream</text>
              </g>

              {/* Radar Sensor */}
              <g filter="url(#nodeShadow)">
                <rect x="480" y="28" width="220" height="118" rx="18" fill="url(#nodeFill)" stroke="#dde5dc" strokeWidth="1.5" />
                <g transform="translate(590, 72)" stroke="#526553" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="0" cy="0" r="16" />
                  <path d="M0-16v5M0 11v5M-16 0h5M11 0h5M-11-11l3 3M8 8l3 3M-11 11l3-3M8-8l3-3" />
                  <path d="M0 0v-10a10 10 0 0 1 7 5" strokeDasharray="2.5 2" opacity="0.85" />
                </g>
                <text x="590" y="112" textAnchor="middle" fill="#243126" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, fontWeight: 600 }}>Radar Sensor</text>
                <text x="590" y="130" textAnchor="middle" fill="#64748b" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11 }}>HTTP/MQTT</text>
              </g>

              {/* Edge Computing Box */}
              <g filter="url(#edgeGlow)">
                <rect x="215" y="168" width="370" height="152" rx="22" fill="url(#edgeFill)" stroke="url(#edgeBorder)" strokeWidth="2.5" />
                <g transform="translate(400, 238)" stroke="#3a493b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <rect x="-26" y="-20" width="52" height="40" rx="8" />
                  <path d="M-26-10h10M-26 0h10M-26 10h10M26-10h-10M26 0h-10M26 10h-10" />
                  <path d="M-16-14h32M-16-6h26M-16 2h30M-16 10h22" />
                </g>
                <text x="400" y="268" textAnchor="middle" fill="#243126" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 16, fontWeight: 600 }}>Edge Computing Box</text>
                <text x="400" y="308" textAnchor="middle" fill="#526553" style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: '0.02em' }}>YOLO · ByteTrack · OCR · Fusion</text>
              </g>

              {/* REST API */}
              <g filter="url(#nodeShadow)">
                <rect x="100" y="388" width="220" height="118" rx="18" fill="url(#nodeFill)" stroke="#dde5dc" strokeWidth="1.5" />
                <g transform="translate(210, 432)" stroke="#526553" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <path d="M-12-14l10 14-10 14M12-14l-10 14 10 14" />
                  <path d="M-3-18v36M3-18v36" />
                </g>
                <text x="210" y="472" textAnchor="middle" fill="#243126" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, fontWeight: 600 }}>REST API</text>
                <text x="210" y="490" textAnchor="middle" fill="#64748b" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11 }}>Events · Sessions</text>
              </g>

              {/* PMS / Payment */}
              <g filter="url(#nodeShadow)">
                <rect x="480" y="388" width="220" height="118" rx="18" fill="url(#nodeFill)" stroke="#dde5dc" strokeWidth="1.5" />
                <g transform="translate(590, 432)" stroke="#526553" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  <circle cx="-12" cy="0" r="10" />
                  <circle cx="12" cy="0" r="10" />
                  <path d="M-2 0h4" />
                  <path d="M-12-6c3 0 5 2 5 6s-2 6-5 6M12-6c-3 0-5 2-5 6s2 6 5 6" />
                </g>
                <text x="590" y="472" textAnchor="middle" fill="#243126" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, fontWeight: 600 }}>PMS / Payment</text>
                <text x="590" y="490" textAnchor="middle" fill="#64748b" style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11 }}>Integrations</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
