/** Reusable quick application reassurance, including reduced-motion support. */
export function QuickApplyIndicator({ label = "Apply in under 60 seconds" }: { label?: string }) {
  return (
    <div className="ion-quick-apply flex items-center gap-3 rounded-xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-violet-50 px-3 py-2.5">
        <div className="relative flex h-10 w-10 shrink-0 items-center justify-center" aria-hidden="true">
          <div className="ion-application-icon-flip relative h-10 w-10">
            <span className="ion-application-icon-clock absolute inset-0 flex items-center justify-center rounded-full bg-white text-[#0D9488] shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" focusable="false">
                <path d="M10 2h4M12 2v3M18 5l2 2" />
                <circle cx="12" cy="14" r="8" />
                <path d="M12 14V9" />
                <circle cx="12" cy="14" r="0.75" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="ion-application-icon-logo absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 2048 2048" className="h-10 w-10" focusable="false">
                <circle cx="1024" cy="1024" r="892" fill="#0F172A"/>
                <path d="M913 535 L1139 461 L1139 1591 L913 1591 Z" fill="#0FA3A1"/>
              </svg>
            </span>
          </div>
          <style>{`
            @keyframes ion-application-icon-turn {
              0%, 38% { transform: rotateY(0deg); }
              50%, 88% { transform: rotateY(180deg); }
              100% { transform: rotateY(360deg); }
            }
            .ion-application-icon-flip {
              transform-style: preserve-3d;
              animation: ion-application-icon-turn 4s ease-in-out infinite;
            }
            .ion-application-icon-clock,
            .ion-application-icon-logo {
              backface-visibility: hidden;
              -webkit-backface-visibility: hidden;
            }
            .ion-application-icon-logo { transform: rotateY(180deg); }
            @media (prefers-reduced-motion: reduce) {
              .ion-application-icon-flip { animation: none; }
              .ion-application-icon-logo { visibility: hidden; }
            }
          `}</style>
        </div>
        <div><p className="text-sm leading-tight font-bold tracking-tight text-gray-900 sm:text-base">{label}</p><p className="mt-1 text-xs text-gray-600">No account required.</p></div>
      </div>
  )
}
