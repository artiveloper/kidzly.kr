'use client';

import Script from 'next/script';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { List } from 'lucide-react';
import type { MapBounds } from '@/domain/daycare';
import { DEFAULT_BOUNDS } from '@/domain/daycare';

export type NaverMapHandle = {
    panTo: (lat: number, lng: number) => void;
    getCurrentBounds: () => MapBounds | null;
};

/** 지도에 마커로 찍을 수 있는 최소 형태 — 어린이집·놀이시설이 공통으로 만족한다 */
export type MapMarkerItem = {
    id: string;
    name: string;
    latitude: number | null;
    longitude: number | null;
};

/** 레이어별 마커·클러스터 색상. 한 번에 한 레이어만 그리므로 지도 전체가 이 테마를 쓴다 */
export type MapMarkerTheme = {
    base: string;
    selected: string;
    clusterTiers: readonly { size: number; bg: string }[];
};

export const DAYCARE_MARKER_THEME: MapMarkerTheme = {
    base: '#10b981',
    selected: '#059669',
    clusterTiers: [
        { size: 36, bg: '#10b981' },
        { size: 44, bg: '#059669' },
        { size: 52, bg: '#047857' },
        { size: 60, bg: '#065f46' },
    ],
};

export const PLACE_MARKER_THEME: MapMarkerTheme = {
    base: '#8b5cf6',
    selected: '#7c3aed',
    clusterTiers: [
        { size: 36, bg: '#8b5cf6' },
        { size: 44, bg: '#7c3aed' },
        { size: 52, bg: '#6d28d9' },
        { size: 60, bg: '#5b21b6' },
    ],
};

export const PLAYGROUND_MARKER_THEME: MapMarkerTheme = {
    base: '#f59e0b',
    selected: '#d97706',
    clusterTiers: [
        { size: 36, bg: '#f59e0b' },
        { size: 44, bg: '#d97706' },
        { size: 52, bg: '#b45309' },
        { size: 60, bg: '#92400e' },
    ],
};

interface NaverMapProps {
    items: MapMarkerItem[];
    markerTheme: MapMarkerTheme;
    selectedId?: string | null;
    hoveredId?: string | null;
    initialCenter?: { lat: number; lng: number } | null;
    onSelectItem: (id: string) => void;
    onBoundsChange: (bounds: MapBounds) => void;
    onOpenBottomSheet: () => void;
}

const CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

const DEFAULT_CENTER = {
    lat: (DEFAULT_BOUNDS.north + DEFAULT_BOUNDS.south) / 2,
    lng: (DEFAULT_BOUNDS.east + DEFAULT_BOUNDS.west) / 2,
};

const NAME_MIN_ZOOM = 16;

function markerHtml(name: string, showName: boolean, selected: boolean, theme: MapMarkerTheme): string {
    const color = selected ? theme.selected : theme.base;
    const size = selected ? 36 : 28;
    const dotSize = selected ? 11 : 8;
    const border = selected ? '3px' : '2.5px';
    const shadow = selected
        ? `0 4px 12px ${color}73`
        : '0 2px 6px rgba(0,0,0,0.18)';

    const dot = `
    <div style="
      width:${size}px;height:${size}px;border-radius:50%;
      background:#fff;border:${border} solid ${color};
      display:flex;align-items:center;justify-content:center;
      box-shadow:${shadow};
      ${selected ? 'transform:scale(1.1);' : ''}
    ">
      <div style="width:${dotSize}px;height:${dotSize}px;border-radius:50%;background:${color};"></div>
    </div>
    <div style="width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid ${color};margin-top:-1px;"></div>`;

    if (showName || selected) {
        return `
      <div style="display:flex;flex-direction:column;align-items:center;pointer-events:none;">
        ${dot}
        <div style="
          margin-top:2px;background:${selected ? color : 'rgba(255,255,255,0.95)'};
          color:${selected ? '#fff' : '#111827'};
          font-size:${selected ? '11px' : '10px'};font-weight:${selected ? '700' : '600'};
          padding:${selected ? '3px 8px' : '2px 6px'};border-radius:4px;
          white-space:nowrap;max-width:120px;overflow:hidden;text-overflow:ellipsis;
          font-family:-apple-system,sans-serif;
          box-shadow:${selected ? `0 2px 8px ${color}66` : '0 1px 4px rgba(0,0,0,0.15)'};
          border:1px solid ${selected ? color : `${theme.base}40`};
        ">${name}</div>
      </div>`;
    }

    return `
    <div style="display:flex;flex-direction:column;align-items:center;pointer-events:none;">
      ${dot}
    </div>`;
}

// 마커 아이콘·앵커·z-index를 강조 상태(선택 또는 목록 hover)에 맞게 적용
function applyMarkerIcon(
    marker: naver.maps.Marker,
    name: string,
    showName: boolean,
    highlighted: boolean,
    theme: MapMarkerTheme,
): void {
    marker.setIcon({
        content: markerHtml(name, showName, highlighted, theme),
        anchor: new naver.maps.Point(highlighted ? 18 : 14, highlighted ? 50 : 41),
    });
    marker.setZIndex(highlighted ? 10 : 1);
}

function getBounds(map: naver.maps.Map): MapBounds {
    const bounds = map.getBounds() as naver.maps.LatLngBounds;
    const ne = bounds.getNE();
    const sw = bounds.getSW();
    return { north: ne.lat(), east: ne.lng(), south: sw.lat(), west: sw.lng() };
}

// 클러스터 마커 개수 구간별 아이콘 (작을수록 옅고, 많을수록 짙다)
const CLUSTER_INDEX_GENERATOR = [10, 30, 100];

function getClusterIcons(theme: MapMarkerTheme): naver.maps.HtmlIcon[] {
    return theme.clusterTiers.map(({ size, bg }) => ({
        content: `
        <div style="
          width:${size}px;height:${size}px;border-radius:50%;
          background:${bg};border:3px solid #fff;
          box-shadow:0 2px 8px rgba(0,0,0,0.25);
          display:flex;align-items:center;justify-content:center;
          color:#fff;font-weight:700;font-size:${size >= 52 ? 14 : 13}px;
          font-family:-apple-system,sans-serif;
        "><span class="knm-cluster-count"></span></div>`,
        size: new naver.maps.Size(size, size),
        anchor: new naver.maps.Point(size / 2, size / 2),
    }));
}

// 클러스터 마커에 실제 소속 마커 개수를 표시
function clusterStylingFunction(clusterMarker: naver.maps.Marker, count: number): void {
    const countEl = clusterMarker.getElement().querySelector<HTMLElement>('.knm-cluster-count');
    if (countEl) countEl.textContent = String(count);
}

const NaverMap = forwardRef<NaverMapHandle, NaverMapProps>(function NaverMap({
    items,
    markerTheme,
    selectedId,
    hoveredId,
    initialCenter,
    onSelectItem,
    onBoundsChange,
    onOpenBottomSheet,
}, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<naver.maps.Map | null>(null);
    const markersRef = useRef<Map<string, naver.maps.Marker>>(new Map());
    const clusterRef = useRef<MarkerClustering | null>(null);
    const onBoundsChangeRef = useRef(onBoundsChange);
    const isProgrammaticMoveRef = useRef(false);
    const [sdkLoaded, setSdkLoaded] = useState(false);
    const [scriptLoaded, setScriptLoaded] = useState(false);
    const [zoom, setZoom] = useState(16);

    useImperativeHandle(ref, () => ({
        panTo(lat: number, lng: number) {
            if (!mapRef.current) return;
            isProgrammaticMoveRef.current = true;
            mapRef.current.panTo(
                new naver.maps.LatLng(lat, lng),
                { duration: 400, easing: 'easeOutCubic' }
            );
        },
        getCurrentBounds() {
            if (!mapRef.current) return null;
            return getBounds(mapRef.current);
        },
    }));

    useEffect(() => {
        onBoundsChangeRef.current = onBoundsChange;
    }, [onBoundsChange]);

    // 지도 초기화
    useEffect(() => {
        if (!scriptLoaded || !containerRef.current || mapRef.current) return;

        const center = initialCenter ?? DEFAULT_CENTER;
        const map = new naver.maps.Map(containerRef.current, {
            center: new naver.maps.LatLng(center.lat, center.lng),
            zoom: 16,
            mapTypeControl: false,
            scaleControl: false,
            logoControl: true,
            logoControlOptions: { position: naver.maps.Position.BOTTOM_RIGHT },
        });

        mapRef.current = map;

        let isFirstIdle = true;

        naver.maps.Event.addListener(map, 'idle', () => {
            if (isFirstIdle) {
                isFirstIdle = false;
                if (initialCenter) onBoundsChangeRef.current(getBounds(map));
                return;
            }
            if (isProgrammaticMoveRef.current) { isProgrammaticMoveRef.current = false; return; }
            setZoom(map.getZoom());
            onBoundsChangeRef.current(getBounds(map));
        });

        onBoundsChangeRef.current(initialCenter ? getBounds(map) : DEFAULT_BOUNDS);
    }, [scriptLoaded, initialCenter]);

    // 마커 동기화
    useEffect(() => {
        if (!scriptLoaded || !mapRef.current) return;
        const map = mapRef.current;
        const existing = markersRef.current;
        const nextIds = new Set(items.map((item) => item.id));

        for (const [id, marker] of existing) {
            if (!nextIds.has(id)) {
                marker.setMap(null);
                existing.delete(id);
            }
        }

        for (const item of items) {
            if (!item.latitude || !item.longitude) continue;

            const showName = zoom >= NAME_MIN_ZOOM;
            const selected = item.id === selectedId;
            const existingMarker = existing.get(item.id);

            if (existingMarker) {
                applyMarkerIcon(existingMarker, item.name, showName, selected, markerTheme);
            } else {
                // map은 여기서 지정하지 않는다 — 클러스터링 인스턴스가 노출 여부를 관리한다
                const marker = new naver.maps.Marker({
                    position: new naver.maps.LatLng(item.latitude, item.longitude),
                    title: item.name,
                });
                applyMarkerIcon(marker, item.name, showName, selected, markerTheme);
                naver.maps.Event.addListener(marker, 'click', () =>
                    onSelectItem(item.id),
                );
                existing.set(item.id, marker);
            }
        }

        // 선택된 마커는 클러스터에서 제외하고 항상 단독으로 강조 노출
        const clusterableMarkers: naver.maps.Marker[] = [];
        let selectedMarker: naver.maps.Marker | null = null;
        for (const [id, marker] of existing) {
            if (id === selectedId) {
                selectedMarker = marker;
            } else {
                clusterableMarkers.push(marker);
            }
        }

        clusterRef.current?.setMap(null);
        clusterRef.current = new MarkerClustering({
            map,
            markers: clusterableMarkers,
            disableClickZoom: false,
            minClusterSize: 2,
            maxZoom: NAME_MIN_ZOOM,
            gridSize: 100,
            icons: getClusterIcons(markerTheme),
            indexGenerator: CLUSTER_INDEX_GENERATOR,
            averageCenter: true,
            stylingFunction: clusterStylingFunction,
        });

        selectedMarker?.setMap(map);
    }, [scriptLoaded, items, markerTheme, onSelectItem, zoom, selectedId]);

    // 목록 hover 시 해당 마커를 선택 상태와 동일하게 강조하고, hover out 시 되돌린다
    useEffect(() => {
        if (!scriptLoaded || !hoveredId || hoveredId === selectedId) return;

        const marker = markersRef.current.get(hoveredId);
        // 클러스터에 묶여 노출되지 않는 마커는 대상이 아니다
        if (!marker || !marker.getMap()) return;

        const item = items.find((i) => i.id === hoveredId);
        if (!item) return;

        const showName = zoom >= NAME_MIN_ZOOM;
        applyMarkerIcon(marker, item.name, showName, true, markerTheme);

        return () => {
            applyMarkerIcon(marker, item.name, showName, false, markerTheme);
        };
    }, [scriptLoaded, hoveredId, selectedId, items, markerTheme, zoom]);

    if (!CLIENT_ID) {
        return (
            <div className="w-full h-full flex items-center justify-center bg-gray-100 text-sm text-gray-500">
                <p>
                    <code className="bg-gray-200 px-1 rounded">
                        NEXT_PUBLIC_NAVER_MAP_CLIENT_ID
                    </code>
                    를 설정해 주세요.
                </p>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full">
            <Script
                src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${CLIENT_ID}`}
                strategy="afterInteractive"
                onReady={() => setSdkLoaded(true)}
            />
            {sdkLoaded && (
                <Script
                    src="/vendor/naver-marker-clustering.js"
                    strategy="afterInteractive"
                    onReady={() => setScriptLoaded(true)}
                />
            )}
            <div ref={containerRef} className="w-full h-full" />
            <button
                onClick={onOpenBottomSheet}
                className="md:hidden absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-4 flex items-center gap-2 bg-white rounded-full px-4 py-2.5 shadow-lg border border-gray-200 text-sm font-medium text-gray-700 z-10"
            >
                <List size={16} />
                목록 보기
            </button>
        </div>
    );
});

export default NaverMap;
