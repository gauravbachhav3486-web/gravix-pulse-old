import { useState } from 'react';
import { AppWindow, Download, ExternalLink } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const WINDOWS_RELEASES_URL =
  'https://github.com/gauravbachhav3486-web/gravix-pulse/releases/latest';

interface AppInstallButtonsProps {
  compact?: boolean;
}

export function AppInstallButtons({ compact = false }: AppInstallButtonsProps) {
  const isElectron = Boolean(window.gravixElectron?.isElectron);
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [installHint, setInstallHint] = useState<string | null>(null);

  const handleInstallWebApp = async () => {
    setInstallHint(null);
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        setInstallHint('Gravix-Pulse installed as a standalone app.');
      }
      return;
    }

    if (isIOS) {
      setInstallHint('On iPhone/iPad: tap Share in Safari, then choose "Add to Home Screen".');
      return;
    }

    setInstallHint(
      'Click the Install App icon in your browser address bar (or open in a dedicated Chrome/Edge/Comet tab).'
    );
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={WINDOWS_RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-1.5 font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
            compact ? 'h-8 px-3 text-xs' : 'px-3.5 py-2 text-xs'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Windows Desktop (.exe)</span>
          <ExternalLink className="w-3 h-3 opacity-75" />
        </a>

        {!isInstalled && !isElectron && (
          <button
            type="button"
            onClick={() => void handleInstallWebApp()}
            className={`inline-flex w-full md:w-auto items-center justify-center gap-1.5 font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isInstallable
                ? 'text-white bg-indigo-600 hover:bg-indigo-500 border-indigo-400/40 md:text-emerald-200 md:bg-emerald-600/25 md:hover:bg-emerald-600/35 md:border-emerald-400/40'
                : 'text-white bg-indigo-600 hover:bg-indigo-500 border-indigo-400/40 md:text-slate-200 md:bg-white/5 md:hover:bg-white/10 md:border-white/15'
            } ${compact ? 'h-8 px-3 text-xs' : 'px-3.5 py-2 text-xs'}`}
          >
            <AppWindow className="w-3.5 h-3.5" />
            <span>Install Web App</span>
          </button>
        )}
      </div>

      {installHint && (
        <p className="text-[11px] text-slate-300 leading-relaxed">{installHint}</p>
      )}
    </div>
  );
}
