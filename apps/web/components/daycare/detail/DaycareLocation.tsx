'use client';

// 독립 상세에 시설 위치를 표시하고 같은 좌표의 키즐리 지도로 연결한다.
import { useCallback, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { MapPin } from 'lucide-react';

const CLIENT_ID = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

type Props = { id: string; name: string; lat: number; lng: number };

export default function DaycareLocation({ id, name, lat, lng }: Props) {
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);

    const attachMap = useCallback((container: HTMLDivElement | null) => {
        if (!container) return;
        let map: naver.maps.Map | undefined;
        let marker: naver.maps.Marker | undefined;
        try {
            const center = new naver.maps.LatLng(lat, lng);
            map = new naver.maps.Map(container, {
                center,
                zoom: 16,
                draggable: false,
                scrollWheel: false,
                pinchZoom: false,
                disableDoubleClickZoom: true,
                keyboardShortcuts: false,
            });
            marker = new naver.maps.Marker({ map, position: center, title: name });
        } catch {
            map?.destroy();
            setFailed(true);
            return;
        }
        return () => {
            marker?.setMap(null);
            map?.destroy();
        };
    }, [lat, lng, name]);

    return (
        <div className="mt-4 space-y-3">
            {CLIENT_ID && !failed && (
                <>
                    <Script
                        src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${CLIENT_ID}`}
                        strategy="afterInteractive"
                        onReady={() => setReady(true)}
                        onError={() => setFailed(true)}
                    />
                    <div
                        ref={ready ? attachMap : null}
                        role="region"
                        aria-label={`${name} 위치 지도`}
                        className="isolate h-44 overflow-hidden rounded-xl bg-gray-100 sm:h-56"
                    />
                </>
            )}
            <Link
                href={`/map?lat=${lat}&lng=${lng}&daycare=${encodeURIComponent(id)}`}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 text-sm font-semibold text-white hover:bg-emerald-800"
            >
                <MapPin size={16} aria-hidden="true" />
                지도에서 보기
            </Link>
        </div>
    );
}
