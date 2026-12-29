'use client';

import { useState, useMemo, useRef, useEffect, Suspense } from 'react';
import { flushSync } from 'react-dom';
import { useRouter, usePathname } from 'next/navigation';
import { parseAsFloat, parseAsString, useQueryState, useQueryStates } from 'nuqs';
import type { MapBounds } from '@/domain/daycare';
import { DEFAULT_BOUNDS, useDaycaresInBounds, daycareFilterParsers } from '@/domain/daycare';
import type { BlogPostMeta } from '@/lib/blog';
import { useDebounce } from '@/hooks/useDebounce';
import { Search, X } from 'lucide-react';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import Header from '@/components/common/Header';
import ListPanel from '../list/ListPanel';
import NaverMap, {
    type NaverMapHandle,
    DAYCARE_MARKER_THEME,
    PLACE_MARKER_THEME,
    PLAYGROUND_MARKER_THEME,
} from './NaverMap';
import { useIsMobile } from '@workspace/ui/hooks/use-mobile';
import DaycareDetailView from '../detail/DaycareDetailView';
import DaycareDetailLoading from '../detail/DaycareDetailLoading';
import DaycareFilters from '../list/filters/DaycareFilters';
import { usePlaygroundsInBounds } from '@/domain/playground';
import { placeFilterParsers, toPlaceFilters, usePlacesInBounds } from '@/domain/place';
import {
    mapLayerParsers,
    MAP_LAYER_TABS_ENABLED,
    DEFAULT_MAP_LAYER,
    type MapLayer,
} from '@/lib/map/layer-params';
import MapLayerToggle from '@/components/map/MapLayerToggle';
import PlaygroundListPanel from '@/components/playground/PlaygroundListPanel';
import PlaygroundInfoCard from '@/components/playground/PlaygroundInfoCard';
import PlaceListPanel from '@/components/place/PlaceListPanel';
import PlaceInfoCard from '@/components/place/PlaceInfoCard';
import PlaceFilters from '@/components/place/filters/PlaceFilters';

interface DaycareMapProps {
    promoPosts?: BlogPostMeta[];
    latestPosts?: BlogPostMeta[];
}

export default function DaycareMap({ promoPosts = [], latestPosts = [] }: DaycareMapProps) {
    const router = useRouter();
    const pathname = usePathname();
    const isMobile = useIsMobile();
    const [rawBounds, setRawBounds] = useState<MapBounds>(DEFAULT_BOUNDS);
    const bounds = useDebounce(rawBounds, 600);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    // PC 목록 hover 중인 어린이집 — 지도 마커를 선택 상태와 동일하게 강조
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const [{ lat, lng }] = useQueryStates({ lat: parseAsFloat, lng: parseAsFloat });
    const [initialCenter] = useState<{ lat: number; lng: number } | null>(() => {
        if (lat !== null && lng !== null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
            return { lat, lng };
        }
        return null;
    });

    // 목록 Drawer 상태 — 홈 검색(q 파라미터)으로 진입하면 모바일에서 목록을 열어 결과를 노출
    const [isListOpen, setIsListOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        return new URLSearchParams(window.location.search).has('q');
    });

    const [searchQuery, setSearchQuery] = useQueryState('q', parseAsString.withDefault(''));
    const debouncedSearchQuery = useDebounce(searchQuery, 300);
    const [activeType] = useQueryState('type', daycareFilterParsers.type);
    const [vehicleOperation] = useQueryState('vehicle', daycareFilterParsers.vehicle);
    const [activeServices] = useQueryState('services', daycareFilterParsers.services);
    const [activeAge] = useQueryState('age', daycareFilterParsers.age);

    const [layer, setLayer] = useQueryState('layer', mapLayerParsers.layer);
    const isDaycareLayer = layer === 'daycare';
    const isPlaceLayer = layer === 'place';
    const isPlaygroundLayer = layer === 'playground';
    // 놀이시설·놀거리 선택은 URL이 아닌 로컬 상태다 — 상세 페이지 없이 정보 카드만 띄운다
    const [selectedPlaygroundId, setSelectedPlaygroundId] = useState<string | null>(null);
    const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

    const { data: playgrounds = [], isFetching: isFetchingPlaygrounds } = usePlaygroundsInBounds(
        bounds,
        isPlaygroundLayer,
    );

    const [placeTypes] = useQueryState('ptype', placeFilterParsers.ptype);
    const [placeAges] = useQueryState('page', placeFilterParsers.page);
    const [placeIndoorOutdoors] = useQueryState('io', placeFilterParsers.io);
    const [placeFreeOnly] = useQueryState('free', placeFilterParsers.free);
    const [placeParkingOnly] = useQueryState('parking', placeFilterParsers.parking);

    const placeFilters = useMemo(
        () =>
            toPlaceFilters({
                ptype: placeTypes,
                page: placeAges,
                io: placeIndoorOutdoors,
                free: placeFreeOnly,
                parking: placeParkingOnly,
            }),
        [placeTypes, placeAges, placeIndoorOutdoors, placeFreeOnly, placeParkingOnly]
    );

    const { data: places = [], isFetching: isFetchingPlaces } = usePlacesInBounds(
        bounds,
        placeFilters,
        isPlaceLayer,
    );

    const { data: daycares = [], isFetching } = useDaycaresInBounds(bounds, {
        query: debouncedSearchQuery || undefined,
        vehicleOperation: vehicleOperation || undefined,
        services: activeServices.length > 0 ? activeServices : undefined,
        ages: activeAge !== null ? [Number(activeAge)] : undefined,
    });

    const mapViewRef = useRef<NaverMapHandle>(null);
    // pathname 기반 선택된 어린이집 ID (마커 강조 + Drawer 제어 공통)
    const pathnameId = pathname.startsWith('/daycare/') ? pathname.slice('/daycare/'.length) : null;

    // 어린이집 레이어가 아니면 어린이집 상세를 띄우지 않는다 (딥링크로 두 상태가 함께 들어올 수 있다)
    const activeDaycareId = isDaycareLayer ? pathnameId : null;
    const [linkedDaycareId, setLinkedDaycareId] = useQueryState('daycare', parseAsString);
    const mapSelectionId = isDaycareLayer && !pathnameId && linkedDaycareId && /^\d{11}$/.test(linkedDaycareId)
        ? linkedDaycareId
        : null;

    // 목록에서 연 상세를 닫으면 마운트된 목록의 스크롤 위치가 유지된다.
    const listDaycareId = isMobile && isListOpen ? activeDaycareId : null;

    // 모바일 키보드 오픈 시 브라우저가 body를 스크롤해 Drawer가 Header 뒤로 밀리는 현상 방지
    useEffect(() => {
        const vv = window.visualViewport;
        if (!vv) return;
        const resetScroll = () => window.scrollTo(0, 0);
        vv.addEventListener('scroll', resetScroll);
        return () => vv.removeEventListener('scroll', resetScroll);
    }, []);

    const handleBoundsChange = (newBounds: MapBounds) => {
        setRawBounds(newBounds);
    };

    // 좌표로 진입한 경우 기본 지역의 캐시가 새 위치의 마커로 잠깐 보이지 않게 한다.
    const waitingForCenter = initialCenter !== null && bounds === DEFAULT_BOUNDS;
    const filteredDaycares = useMemo(() => {
        if (waitingForCenter) return [];
        return daycares.filter(
            (d) => activeType.length === 0 || activeType.includes(d.typeName)
        );
    }, [daycares, activeType, waitingForCenter]);

    const handleSearch = (query: string) => {
        const trimmed = query.trim();
        if (!trimmed) return;
        setRecentSearches((prev) =>
            [trimmed, ...prev.filter((s) => s !== trimmed)].slice(0, 5)
        );
    };

    const handleSelectDaycare = (id: string) => {
        const href = `/daycare/${id}${window.location.search}`;
        if (pathnameId) router.replace(href, { scroll: false });
        else router.push(href, { scroll: false });
    };

    const searchInputRef = useRef<HTMLInputElement>(null);
    const searchTriggerRef = useRef<HTMLButtonElement>(null);

    const openListSearch = () => {
        flushSync(() => setIsListOpen(true));
        searchInputRef.current?.focus({ preventScroll: true });
    };

    const closeListSearch = () => {
        setIsListOpen(false);
        searchTriggerRef.current?.focus({ preventScroll: true });
    };

    const handleOpenList = () => {
        setIsListOpen(true);
    };

    const handleSelectPlayground = (id: string) => {
        setSelectedPlaygroundId(id);
        setIsListOpen(false);
        const playground = playgrounds.find((p) => p.id === id);
        if (playground) mapViewRef.current?.panTo(playground.latitude, playground.longitude);
    };

    const handleSelectPlace = (id: string) => {
        setSelectedPlaceId(id);
        setIsListOpen(false);
        const place = places.find((p) => p.id === id);
        if (place) mapViewRef.current?.panTo(place.latitude, place.longitude);
    };

    const handleLayerChange = (nextLayer: MapLayer) => {
        setSelectedPlaygroundId(null);
        setSelectedPlaceId(null);
        setIsListOpen(false);
        // 어린이집 상세가 열린 상태에서 레이어를 바꾸면 지도로 되돌린다
        if (pathnameId) {
            router.replace(
                nextLayer === DEFAULT_MAP_LAYER ? '/map' : `/map?layer=${nextLayer}`
            );
            return;
        }
        // 기본값(daycare)은 쿼리 파라미터에서 제거한다
        setLayer(nextLayer === DEFAULT_MAP_LAYER ? null : nextLayer);
    };

    const selectedPlayground =
        isPlaygroundLayer && selectedPlaygroundId
            ? (playgrounds.find((p) => p.id === selectedPlaygroundId) ?? null)
            : null;

    const selectedPlace =
        isPlaceLayer && selectedPlaceId
            ? (places.find((p) => p.id === selectedPlaceId) ?? null)
            : null;

    const playgroundPanelProps = {
        playgrounds,
        isLoading: isFetchingPlaygrounds,
        selectedId: selectedPlaygroundId,
        onSelect: handleSelectPlayground,
    };

    const placePanelProps = {
        places,
        isLoading: isFetchingPlaces,
        selectedId: selectedPlaceId,
        onSelect: handleSelectPlace,
        isFiltered:
            placeFilters.types.length > 0 ||
            placeFilters.ages.length > 0 ||
            placeFilters.indoorOutdoors.length > 0 ||
            placeFilters.freeOnly ||
            placeFilters.parkingOnly,
    };

    // 레이어마다 지도에 넘길 마커 집합과 선택 동작이 다르다
    const mapLayerProps = isPlaceLayer
        ? {
              items: places,
              markerTheme: PLACE_MARKER_THEME,
              selectedId: selectedPlaceId,
              onSelectItem: handleSelectPlace,
          }
        : isPlaygroundLayer
          ? {
                items: playgrounds,
                markerTheme: PLAYGROUND_MARKER_THEME,
                selectedId: selectedPlaygroundId,
                onSelectItem: handleSelectPlayground,
            }
          : {
                items: filteredDaycares,
                markerTheme: DAYCARE_MARKER_THEME,
                selectedId: activeDaycareId ?? mapSelectionId,
                onSelectItem: handleSelectDaycare,
            };

    const selectedDaycare = mapSelectionId
        ? filteredDaycares.find((daycare) => daycare.id === mapSelectionId)
        : undefined;
    const closeMapSelection = () => {
        void setLinkedDaycareId(null);
    };

    const panelProps = {
        searchQuery,
        onSearchChange: setSearchQuery,
        onClearSearch: () => {
            setSearchQuery(null);
            const currentBounds = mapViewRef.current?.getCurrentBounds();
            if (currentBounds) setRawBounds(currentBounds);
        },
        onSearch: handleSearch,
        recentSearches,
        onRemoveRecentSearch: (s: string) =>
            setRecentSearches((prev) => prev.filter((r) => r !== s)),
        daycares: filteredDaycares,
        isLoading: waitingForCenter || isFetching,
        promoPosts,
    };

    // 목록·상세는 자체 상단 바(닫기·뒤로가기)가 있어 로고 헤더(z-50)까지 덮는 전체 화면으로 띄운다
    const overlayClass = (open: boolean) =>
        `md:hidden fixed inset-0 z-[51] pt-[env(safe-area-inset-top)] bg-white flex flex-col transition-transform duration-300 ease-in-out ${open ? 'translate-y-0' : 'translate-y-full'}`;

    return (
        <div className="flex flex-col h-dvh overflow-hidden">
            <Header
                mapLayout
                hideBottomNav={isMobile && (isListOpen || !!activeDaycareId)}
                mobileContent={
                    MAP_LAYER_TABS_ENABLED ? (
                        <MapLayerToggle
                            layer={layer}
                            onChange={handleLayerChange}
                            listClassName="border border-gray-200 bg-gray-100 p-0.5"
                        />
                    ) : (
                        <button
                            ref={searchTriggerRef}
                            type="button"
                            aria-label="어린이집 이름, 주소로 검색"
                            aria-expanded={isListOpen}
                            aria-controls="mobile-map-list"
                            onClick={openListSearch}
                            className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 text-left text-sm text-gray-700 shadow-sm"
                        >
                            <Search size={18} className="shrink-0" aria-hidden="true" />
                            <span className="truncate">{searchQuery || '어린이집 이름, 주소로 검색'}</span>
                        </button>
                    )
                }
            />

            {/* 모바일은 지도가 하단 탭 바 위에서 끝난다. 오버레이로 탭 바가 숨어도 지도 크기는 유지해
                bounds가 바뀌어 목록이 다시 조회되지 않게 한다 */}
            <div className="flex flex-1 overflow-hidden pb-[calc(3.5rem+env(safe-area-inset-bottom))] sm:pb-0 md:pt-14 lg:pt-0 lg:pl-18">
                <aside className="hidden md:flex w-[360px] shrink-0 flex-col bg-white border-r border-gray-200 overflow-hidden shadow-sm z-10">
                    {isPlaceLayer ? (
                        <PlaceListPanel {...placePanelProps} />
                    ) : isPlaygroundLayer ? (
                        <PlaygroundListPanel {...playgroundPanelProps} />
                    ) : (
                        mapSelectionId ? (
                            <div className="flex-1 overflow-y-auto [scrollbar-gutter:stable]">
                                <ErrorBoundary key={mapSelectionId} fallback={
                                    <button type="button" className="m-3 min-h-11 text-sm underline" onClick={closeMapSelection}>
                                        시설 정보를 불러올 수 없습니다. 목록으로 돌아가기
                                    </button>
                                }>
                                    <Suspense fallback={<DaycareDetailLoading />}>
                                        <DaycareDetailView id={mapSelectionId} latestPosts={latestPosts} onClose={closeMapSelection} />
                                    </Suspense>
                                </ErrorBoundary>
                            </div>
                        ) : <ListPanel {...panelProps} onHoverDaycare={setHoveredId} />
                    )}
                </aside>

                {/* isolate — 네이버 지도 로고(z-100)가 이 영역 밖의 모바일 오버레이(z-48) 위로 새지 않게 쌓임 맥락을 가둔다 */}
                <main className="flex-1 relative isolate">
                    {(isDaycareLayer || isPlaceLayer) && (
                        <div className="md:hidden absolute top-14 left-0 right-0 z-10 pointer-events-none">
                            <div className="pointer-events-auto">
                                {isPlaceLayer ? <PlaceFilters /> : <DaycareFilters />}
                            </div>
                        </div>
                    )}
                    {/* sm 미만은 헤더가 담당한다. sm~md 구간은 필터 바가 아직 떠 있어 그 아래로 내린다 */}
                    {MAP_LAYER_TABS_ENABLED && (
                        <div
                            className={`absolute left-1/2 z-20 hidden -translate-x-1/2 sm:block ${
                                isPlaygroundLayer ? 'top-16 md:top-3' : 'top-28 md:top-3'
                            }`}
                        >
                            <MapLayerToggle layer={layer} onChange={handleLayerChange} />
                        </div>
                    )}
                    <NaverMap
                        ref={mapViewRef}
                        {...mapLayerProps}
                        hoveredId={isDaycareLayer ? hoveredId : null}
                        initialCenter={initialCenter}
                        onBoundsChange={handleBoundsChange}
                        onOpenBottomSheet={handleOpenList}
                    />
                    {selectedDaycare && !isListOpen && (
                        <div className="absolute inset-x-4 bottom-20 z-20 flex items-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm md:hidden">
                            <button
                                type="button"
                                className="min-h-11 min-w-0 flex-1 px-2 text-left"
                                onClick={() => handleSelectDaycare(selectedDaycare.id)}
                            >
                                <span className="block font-semibold text-gray-900">{selectedDaycare.name}</span>
                                <span className="block text-sm text-gray-600">{selectedDaycare.address}</span>
                            </button>
                            <button type="button" className="grid size-11 shrink-0 place-items-center" aria-label="시설 선택 닫기" onClick={closeMapSelection}>
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>
                    )}
                    {selectedPlayground && (
                        <PlaygroundInfoCard
                            playground={selectedPlayground}
                            onClose={() => setSelectedPlaygroundId(null)}
                        />
                    )}
                    {selectedPlace && (
                        <PlaceInfoCard
                            place={selectedPlace}
                            onClose={() => setSelectedPlaceId(null)}
                        />
                    )}
                </main>
            </div>

            {/* 모바일 목록 오버레이 */}
            <div id="mobile-map-list" inert={!isMobile || !isListOpen} className={overlayClass(isMobile && isListOpen)}>
                {isPlaceLayer ? (
                    <PlaceListPanel {...placePanelProps} onClose={() => setIsListOpen(false)} />
                ) : isPlaygroundLayer ? (
                    <PlaygroundListPanel
                        {...playgroundPanelProps}
                        onClose={() => setIsListOpen(false)}
                    />
                ) : (
                    <>
                        <div className={listDaycareId ? 'hidden' : 'min-h-0 flex-1'}>
                            <ListPanel {...panelProps} searchInputRef={searchInputRef} onClose={closeListSearch} />
                        </div>
                        {listDaycareId && (
                            <div className="flex-1 overflow-y-auto pb-4">
                                <Suspense fallback={<DaycareDetailLoading />}>
                                    <DaycareDetailView id={listDaycareId} latestPosts={latestPosts} />
                                </Suspense>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* 모바일 마커 상세 오버레이 */}
            <div className={overlayClass(isMobile && !isListOpen && !!activeDaycareId)}>
                <div className="flex-1 overflow-y-auto pb-4">
                    {activeDaycareId && !isListOpen && (
                        <Suspense key={activeDaycareId} fallback={<DaycareDetailLoading />}>
                            <DaycareDetailView id={activeDaycareId} latestPosts={latestPosts} />
                        </Suspense>
                    )}
                </div>
            </div>
        </div>
    );
}
