// HUD 날씨 칩: 지금 대전 날씨 (누르면 설정에서 고정할 수 있다고 알려준다)
import { useStore } from '../lib/store';
import { WEATHER_META, effectiveWeather, useWeather } from '../lib/weather';

export function HudWeather() {
  const mode = useStore((s) => s.settings.weatherMode);
  const live = useWeather((s) => s.live);
  const w = effectiveWeather(mode, live);
  const meta = WEATHER_META[w.kind];
  const fixed = mode && mode !== 'real';
  return (
    <button
      className="hud-pill hud-weather"
      onClick={() =>
        useStore
          .getState()
          .toastMsg(
            fixed
              ? `${meta.icon} ${meta.label}으로 고정돼 있어요 · 마이 → 설정에서 바꿀 수 있어요`
              : `${meta.icon} 지금 대전은 ${meta.label}${w.temp != null ? ` ${Math.round(w.temp)}°` : ''} · 바람 ${w.wind.toFixed(1)}m/s`,
          )
      }
      aria-label={`날씨 ${meta.label}`}
    >
      {meta.icon}
      {w.temp != null && <span className="small"> {Math.round(w.temp)}°</span>}
    </button>
  );
}
