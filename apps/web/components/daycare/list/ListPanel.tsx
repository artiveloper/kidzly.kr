'use client';

import React from 'react';
import { Search, X } from 'lucide-react';
import type { DaycareListItem } from '@/domain/daycare';
import type { BlogPostMeta } from '@/lib/blog';
import RecentSearches from './RecentSearches';
import DaycareList from './DaycareList';
import DaycareFilters from './filters/DaycareFilters';

interface ListPanelProps {
    searchQuery: string;
    searchInputRef?: React.RefObject<HTMLInputElement | null>;
    onSearchChange: (v: string) => void;
    onClearSearch: () => void;
    onSearch: (v: string) => void;
    recentSearches: string[];
    onRemoveRecentSearch: (s: string) => void;
    daycares: DaycareListItem[];
    isLoading?: boolean;
    scrollRef?: React.RefObject<HTMLDivElement | null>;
    onClose?: () => void;
    promoPosts?: BlogPostMeta[];
    onHoverDaycare?: (id: string | null) => void;
}

export default function ListPanel({
    searchQuery,
    searchInputRef,
    onSearchChange,
    onClearSearch,
    onSearch,
    recentSearches,
    onRemoveRecentSearch,
    daycares,
    isLoading = false,
    scrollRef,
    onClose,
    promoPosts,
    onHoverDaycare,
}: ListPanelProps) {
    return (
        <div className="flex flex-col h-full">
            {/* Search bar */}
            <form
                className="px-4 py-3 border-b border-gray-100 flex items-center gap-2"
                onSubmit={(e) => {
                    e.preventDefault();
                    onSearch(searchQuery);
                }}
            >
                <div className="relative flex-1">
                    <Search
                        size={15}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        ref={searchInputRef}
                        type="text"
                        enterKeyHint="search"
                        aria-label="어린이집 이름, 주소로 검색"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="어린이집 이름, 주소로 검색"
                        className="w-full h-10 pl-9 pr-9 text-base md:text-sm bg-white rounded-lg border border-gray-200 focus:border-emerald-400 focus:bg-white focus:outline-none transition-all"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={onClearSearch}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
                {onClose && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="-m-2 flex size-11 shrink-0 items-center justify-center text-gray-400 hover:text-gray-600"
                        aria-label="닫기"
                    >
                        <X size={20} />
                    </button>
                )}
            </form>

            {/* Recent searches — only when not searching */}
            {!searchQuery && (
                <RecentSearches
                    searches={recentSearches}
                    onSelect={(s) => {
                        onSearchChange(s);
                        onSearch(s);
                    }}
                    onRemove={onRemoveRecentSearch}
                />
            )}

            {/* Filters */}
            <DaycareFilters />

            {/* List */}
            <DaycareList
                daycares={daycares}
                isLoading={isLoading}
                scrollRef={scrollRef}
                promoPosts={promoPosts}
                onHoverDaycare={onHoverDaycare}
            />
        </div>
    );
}
