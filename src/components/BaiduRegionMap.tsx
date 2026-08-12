/**
 * 嘉兴市区县地图
 *
 * - 优先使用百度地图 JS API（BMapGL webgl），绘制真实区县行政边界 + 重点企业红色标注
 * - 无 AK 或百度脚本加载失败时，自动回退到内置的 SVG 行政区划图（真实 GeoJSON 投影）
 *
 * 密钥从环境变量 VITE_BAIDU_MAP_AK 读取（见 .env.local，已被 .gitignore 忽略）。
 */
import React, { useEffect, useRef, useState } from 'react';
import { JIAXING_REGIONS } from '../data/jiaxingMap';

/* ---------- 百度地图全局类型（轻量声明，避免引入 @types/bmapgl） ---------- */
declare global {
  interface Window {
    BMapGL?: any;
    _baiduApiReady?: () => void;
  }
}

const AK = (import.meta.env.VITE_BAIDU_MAP_AK || '').trim();
const SCRIPT_ID = 'baidu-map-api';
// 画布坐标 <-> 经纬度 的近似映射（与 jiaxingMap.ts 的投影参数一致）
const MAP_BBOX = { lonMin: 120.296, lonMax: 121.3396, latMin: 30.2623, latMax: 31.0303, W: 420, H: 300, PAD: 12 };

function canvasToLngLat(x: number, y: number): [number, number] {
  const { lonMin, lonMax, latMin, latMax, W, H, PAD } = MAP_BBOX;
  const lon = lonMin + ((x - PAD) / (W - 2 * PAD)) * (lonMax - lonMin);
  const lat = latMax - ((y - PAD) / (H - 2 * PAD)) * (latMax - latMin);
  return [lon, lat];
}

let scriptPromise: Promise<void> | null = null;
let lastError: string | null = null;

function loadBaiduApi(ak: string): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    if (window.BMapGL) { resolve(); return; }

    const existing = document.getElementById(SCRIPT_ID);
    if (existing) existing.remove();

    window._baiduApiReady = () => {
      if (window.BMapGL) resolve();
      else {
        lastError = '百度地图脚本加载后未找到全局 API';
        reject(new Error(lastError));
      }
    };

    const api = document.createElement('script');
    api.id = SCRIPT_ID;
    api.src = `https://api.map.baidu.com/api?v=3.0&type=webgl&ak=${ak}&callback=_baiduApiReady`;
    api.async = true;
    api.onerror = () => {
      lastError = '百度地图脚本加载失败（网络不可达或 AK 无效）';
      scriptPromise = null; // 允许重试
      reject(new Error(lastError));
    };
    document.head.appendChild(api);
  });
  return scriptPromise;
}

/* 红色「鼎」字标注 —— 自定义 Overlay（官方支持的方式） */
function createRedDotOverlay(B: any, lnglat: any, onClick: () => void) {
  const Proto = Object.create(B.Overlay && B.Overlay.prototype ? B.Overlay.prototype : null);
  Proto.initialize = function (map: any) {
    this._map = map;
    const div = document.createElement('div');
    div.style.cssText =
      'width:22px;height:22px;border-radius:50%;background:#ef4444;' +
      'border:3px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.4);' +
      'display:flex;align-items:center;justify-content:center;' +
      'color:#fff;font-weight:700;font-size:11px;cursor:pointer;' +
      'position:absolute;z-index:999;user-select:none;';
    div.textContent = '鼎';
    div.addEventListener('click', onClick);
    this._div = div;
    const panes = map.getPanes();
    (panes.markerPane || panes.floatPane || map.getContainer()).appendChild(div);
    return div;
  };
  Proto.draw = function () {
    const px = this._map.pointToPixel(this._lnglat);
    this._div.style.left = px.x - 11 + 'px';
    this._div.style.top = px.y - 11 + 'px';
  };
  return {
    __proto__: Proto,
    _lnglat: lnglat,
  };
}

interface BaiduRegionMapProps {
  selectedRegion: string;
  onSelectRegion: (name: string) => void;
  /** 各区县是否有企业（用于着色） */
  hasEnterprise: (name: string) => boolean;
  /** 重点企业名称（红色标注，点击联动） */
  featuredName: string;
  /** 重点企业所属区县 */
  featuredRegion: string;
  className?: string;
}

export function BaiduRegionMap({
  selectedRegion,
  onSelectRegion,
  hasEnterprise,
  featuredName,
  featuredRegion,
  className,
}: BaiduRegionMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [apiState, setApiState] = useState<'loading' | 'ready' | 'error'>('loading');
  const mapRef = useRef<any>(null);
  const polygonsRef = useRef<Map<string, any>>(new Map());
  const featuredOverlaysRef = useRef<any[]>([]);
  const mapStartedRef = useRef(false);

  const styleFor = (name: string) => {
    const isSel = name === selectedRegion;
    const has = hasEnterprise(name);
    if (isSel) return { fill: '#0052D9', fillOpacity: 0.22, stroke: '#0052D9', strokeWeight: 2.5 };
    if (has) return { fill: '#2563eb', fillOpacity: 0.12, stroke: '#93a5c3', strokeWeight: 1 };
    return { fill: '#f8fafc', fillOpacity: 0.12, stroke: '#cbd5e1', strokeWeight: 0.8 };
  };

  /* 加载百度脚本 */
  useEffect(() => {
    if (!AK) { setApiState('error'); return; }
    loadBaiduApi(AK)
      .then(() => setApiState('ready'))
      .catch(() => setApiState('error'));
  }, []);

  /* 初始化真实地图（一次性） */
  useEffect(() => {
    if (apiState !== 'ready' || !containerRef.current || mapStartedRef.current) return;
    const B = window.BMapGL;
    if (!B) { setApiState('error'); return; }
    mapStartedRef.current = true;

    try {
      const map = new B.Map(containerRef.current, { enableHighResolution: true, enableAutoResize: true });
      mapRef.current = map;
      map.centerAndZoom(new B.Point(120.7581, 30.7517), 11);
      map.enableScrollWheelZoom(true);

      map.addControl(new B.NavigationControl({ anchor: B.ANCHOR_TOP_LEFT, showZoomInfo: true }));
      try { map.addControl(new B.ScaleControl({ anchor: B.ANCHOR_BOTTOM_RIGHT })); } catch { /* noop */ }

      // 区县边界
      const bounds = new B.Bounds();
      const drawFeatured = () => {
        const feat = JIAXING_REGIONS.find((r) => r.name === featuredRegion);
        const [lon, lat] = canvasToLngLat(feat ? feat.cx : 212, feat ? feat.cy : 126);
        const pt = new B.Point(lon, lat);
        // 红色标注（自定义 Overlay）
        const dot = createRedDotOverlay(B, pt, () => onSelectRegion(featuredRegion));
        map.addOverlay(dot);
        // 名称标签
        const label = new B.Label(featuredName, { position: pt, offset: new B.Size(0, -34) });
        label.setStyle({
          color: '#dc2626', fontSize: '12px', fontWeight: '700', background: '#ffffff',
          border: '1px solid #ef4444', borderRadius: '12px', padding: '3px 10px',
          whiteSpace: 'nowrap', boxShadow: '0 1px 4px rgba(0,0,0,.15)', fontFamily: 'inherit',
        });
        map.addOverlay(label);
        featuredOverlaysRef.current = [dot, label];
      };

      let remaining = JIAXING_REGIONS.length;
      const finish = () => {
        if (remaining > 0) return;
        if (bounds.getNorthEast()) {
          map.setViewport(bounds, { margins: [40, 40, 40, 40] });
        }
        drawFeatured();
      };

      if (!B.Boundary) { throw new Error('BMapGL.Boundary 不可用'); }

      JIAXING_REGIONS.forEach((region) => {
        const bd = new B.Boundary();
        bd.get(region.name, (rs: any) => {
          const pts: any[] = [];
          if (rs && rs.boundaries) {
            for (const str of rs.boundaries) {
              for (const p of str.split(';')) {
                const [lng, lat] = p.split(',').map(Number);
                if (!isNaN(lng) && !isNaN(lat)) pts.push(new B.Point(lng, lat));
              }
            }
          }
          if (pts.length > 0) {
            const st = styleFor(region.name);
            const poly = new B.Polygon(pts, {
              strokeColor: st.stroke, strokeWeight: st.strokeWeight, strokeOpacity: 0.9,
              fillColor: st.fill, fillOpacity: st.fillOpacity, enableEditing: false, enableMassClear: false,
            });
            poly.addEventListener('click', () => onSelectRegion(region.name));
            map.addOverlay(poly);
            polygonsRef.current.set(region.name, poly);
            for (const p of pts) bounds.extend(p);

            // 区县名标注
            const [lon2, lat2] = canvasToLngLat(region.cx, region.cy);
            const lab = new B.Label(region.name, { position: new B.Point(lon2, lat2) });
            lab.setStyle({
              color: '#334155', fontSize: '12px', fontWeight: '600', background: 'rgba(255,255,255,.8)',
              border: 'none', borderRadius: '4px', padding: '0 4px', fontFamily: 'inherit',
            });
            map.addOverlay(lab);
          }
          remaining -= 1;
          finish();
        });
      });
    } catch (e) {
      console.error('BaiduRegionMap init failed:', e);
      mapStartedRef.current = false;
      setApiState('error');
    }
  }, [apiState]); // eslint-disable-line react-hooks/exhaustive-deps

  /* 选中区县变化 → 重新着色 + 重建重点标注 */
  useEffect(() => {
    const map = mapRef.current;
    const B = window.BMapGL;
    if (!map || !B || !mapStartedRef.current) return;

    polygonsRef.current.forEach((poly, name) => {
      const st = styleFor(name);
      poly.setOptions && poly.setOptions({
        strokeColor: st.stroke, strokeWeight: st.strokeWeight, fillColor: st.fill, fillOpacity: st.fillOpacity,
      });
    });

    // 重建重点标注
    featuredOverlaysRef.current.forEach((o) => { try { map.removeOverlay(o); } catch { /* noop */ } });
    featuredOverlaysRef.current = [];
    const feat = JIAXING_REGIONS.find((r) => r.name === featuredRegion);
    const [lon, lat] = canvasToLngLat(feat ? feat.cx : 212, feat ? feat.cy : 126);
    const pt = new B.Point(lon, lat);
    const dot = createRedDotOverlay(B, pt, () => onSelectRegion(featuredRegion));
    map.addOverlay(dot);
    const label = new B.Label(featuredName, { position: pt, offset: new B.Size(0, -34) });
    label.setStyle({
      color: '#dc2626', fontSize: '12px', fontWeight: '700', background: '#ffffff',
      border: '1px solid #ef4444', borderRadius: '12px', padding: '3px 10px',
      whiteSpace: 'nowrap', boxShadow: '0 1px 4px rgba(0,0,0,.15)', fontFamily: 'inherit',
    });
    map.addOverlay(label);
    featuredOverlaysRef.current = [dot, label];
  }, [selectedRegion, featuredRegion]); // eslint-disable-line react-hooks/exhaustive-deps

  const fallback = !AK || apiState === 'error';

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-[#E5E7EB] shadow-xs ${className || ''}`}>
      {/* 真实百度地图 */}
      {!fallback && <div ref={containerRef} className="w-full h-full min-h-[360px]" />}

      {/* 加载中占位 */}
      {!fallback && apiState === 'loading' && (
        <div className="absolute inset-0 z-10 bg-white/80 flex items-center justify-center text-xs text-slate-400">
          百度地图加载中…
        </div>
      )}

      {/* 无 AK / 加载失败 → SVG 行政区划回退 */}
      {fallback && (
        <div className="bg-gradient-to-br from-blue-50/70 to-emerald-50/70 w-full h-full min-h-[360px] flex items-center justify-center">
          <svg viewBox="0 0 420 300" className="w-full h-full max-h-[420px]" role="img" aria-label="嘉兴市行政区划图">
            <defs>
              <radialGradient id="shadowGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0052D9" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0052D9" stopOpacity="0" />
              </radialGradient>
              <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#0f172a" floodOpacity="0.12" />
              </filter>
            </defs>

            {/* 太湖（西北角） */}
            <path
              d="M2 26 C14 12 30 8 44 12 C58 16 66 28 60 36 C54 44 38 48 24 46 C12 44 4 36 2 26 Z"
              fill="#93c5fd" fillOpacity="0.5" stroke="#94a3b8" strokeWidth="0.8"
            />
            <text x="30" y="30" fontSize="8" fill="#64748b" opacity="0.75">太湖</text>

            {/* 区县轮廓（真实行政边界） */}
            {JIAXING_REGIONS.map((region) => {
              const isActive = selectedRegion === region.name;
              const hasEnt = hasEnterprise(region.name);
              return (
                <g key={region.name} onClick={() => onSelectRegion(region.name)} className="cursor-pointer">
                  <path
                    d={region.path}
                    fill={isActive ? '#bfdbfe' : hasEnt ? '#dbeafe' : '#f0f9ff'}
                    stroke={isActive ? '#0052D9' : '#93a5c3'}
                    strokeWidth={isActive ? 2 : 0.8}
                    strokeLinejoin="round"
                    className="transition-all duration-200 hover:brightness-95"
                  />
                  <text
                    x={region.cx} y={region.cy + 3} textAnchor="middle"
                    fontSize="12" fontWeight={isActive ? 700 : 600}
                    fill={isActive ? '#0052D9' : '#475569'}
                    className="pointer-events-none select-none"
                  >
                    {region.name}
                  </text>
                </g>
              );
            })}

            {/* 重点企业标注 */}
            {(() => {
              const target = JIAXING_REGIONS.find((r) => r.name === featuredRegion);
              if (!target) return null;
              return (
                <g onClick={() => onSelectRegion(featuredRegion)} className="cursor-pointer">
                  <circle cx={target.cx} cy={target.cy} r="26" fill="url(#shadowGlow)" />
                  <circle cx={target.cx} cy={target.cy} r="9" fill="#ef4444" stroke="#ffffff" strokeWidth="2" filter="url(#softShadow)" />
                  <text x={target.cx} y={target.cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" className="pointer-events-none select-none">鼎</text>
                  <g transform={`translate(${Math.max(2, Math.min(420 - 186, target.cx - 92))}, ${target.cy - 34})`} className="pointer-events-none">
                    <rect width="184" height="22" rx="11" fill="#ffffff" fillOpacity="0.95" stroke="#ef4444" strokeWidth="1" />
                    <text x="92" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">{featuredName}</text>
                  </g>
                </g>
              );
            })()}
          </svg>
        </div>
      )}

      {/* 图例（真实地图与回退图共用） */}
      <div className="absolute bottom-3 right-4 flex flex-col gap-1.5 bg-white/85 backdrop-blur rounded-lg px-3 py-2 border border-slate-100 shadow-sm text-[10px] text-slate-500 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#dbeafe] border border-slate-300 inline-block" /> 有企业区县
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#f0f9ff] border border-slate-300 inline-block" /> 暂无企业
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] border border-white inline-block" /> 重点企业
        </div>
        {fallback && (
          <div className="text-[9px] text-amber-600 mt-0.5">
            {!AK ? '未配置百度地图 AK · 显示示意' : '百度地图加载失败 · 显示示意'}
          </div>
        )}
      </div>
    </div>
  );
}
