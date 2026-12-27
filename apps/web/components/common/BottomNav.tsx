'use client';

// 모바일 하단과 PC 지도 왼쪽에 표시하는 주 메뉴
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, List, Map as MapIcon, Trophy } from 'lucide-react';

const TABS = [
    { href: '/map', label: '지도', Icon: MapIcon },
    { href: '/daycares', label: '목록', Icon: List },
    { href: '/rankings', label: '랭킹', Icon: Trophy },
    { href: '/contents', label: '콘텐츠', Icon: BookOpen },
];

export default function BottomNav({ mapLayout = false }: { mapLayout?: boolean }) {
    const pathname = usePathname();

    return (
        <nav
            aria-label="주 메뉴"
            className={`fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] sm:hidden ${
                mapLayout ? 'lg:inset-y-0 lg:right-auto lg:block lg:w-18 lg:overflow-y-auto lg:border-t-0 lg:border-r lg:pb-0' : ''
            }`}
        >
            {mapLayout && (
                <Link href="/" className="hidden h-18 items-center justify-center lg:flex">
                    <Image src="/favicon-180.png" alt="키즐리 홈" width={72} height={72} unoptimized />
                </Link>
            )}
            <ul className="grid h-14 grid-cols-4 lg:h-auto lg:grid-cols-1">
                {TABS.map(({ href, label, Icon }) => {
                    const active = mapLayout ? href === '/map' : pathname.startsWith(href);
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                aria-current={active ? 'page' : undefined}
                                className={`flex h-full flex-col items-center justify-center gap-0.5 text-[11px] lg:h-18 lg:gap-1 lg:text-xs lg:focus-visible:-outline-offset-2 ${
                                    active
                                        ? 'font-bold text-gray-900 lg:bg-emerald-50 lg:text-emerald-700'
                                        : 'font-medium text-gray-500 lg:hover:bg-gray-50 lg:hover:text-gray-900'
                                }`}
                            >
                                <Icon size={22} strokeWidth={active ? 2.25 : 1.75} aria-hidden="true" />
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
