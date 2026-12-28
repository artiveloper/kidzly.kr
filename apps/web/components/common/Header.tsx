'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@workspace/ui/components/button';
import BottomNav from '@/components/common/BottomNav';

type HeaderProps = {
    mapLayout?: boolean;
    /** 모바일에서 로고와 가로 메뉴 대신 표시할 콘텐츠 */
    mobileContent?: ReactNode;
    /** 모바일 하단 탭 바를 숨긴다. 화면 전체를 덮는 오버레이가 열렸을 때 쓴다 */
    hideBottomNav?: boolean;
}

export default function Header({ mapLayout = false, mobileContent, hideBottomNav = false }: HeaderProps = {}) {
    const pathname = usePathname();

    const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-gray-200 grid grid-cols-3 items-center px-4 ${mapLayout && mobileContent ? 'max-md:border-transparent max-md:bg-transparent' : ''} ${mapLayout ? 'lg:hidden' : 'sm:px-[max(1.25rem,calc(50%_-_19.75rem))]'}`}
            >
                <Link href="/" className={`min-h-11 items-center justify-self-start ${mobileContent ? 'hidden md:flex' : 'flex'}`}>
                    <Image src="/logo-v2.png" alt="키즐리" width={62} height={13} priority />
                </Link>

                {mobileContent && (
                    <div className="col-span-3 min-w-0 md:hidden">
                        {mobileContent}
                    </div>
                )}

                <div
                    className={`col-start-2 hidden items-center gap-2 ${mobileContent ? 'md:flex' : 'sm:flex'} ${
                        mapLayout ? 'justify-self-center' : 'col-span-2 justify-self-end'
                    }`}
                >
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className={
                            isActive('/map')
                                ? 'text-gray-900 font-bold'
                                : 'text-gray-500 font-semibold'
                        }
                    >
                        <Link href="/map">지도</Link>
                    </Button>
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className={
                            isActive('/daycares')
                                ? 'text-gray-900 font-bold'
                                : 'text-gray-500 font-semibold'
                        }
                    >
                        <Link href="/daycares">어린이집 찾기</Link>
                    </Button>
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className={
                            isActive('/rankings')
                                ? 'text-gray-900 font-bold'
                                : 'text-gray-500 font-semibold'
                        }
                    >
                        <Link href="/rankings">랭킹</Link>
                    </Button>
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className={
                            isActive('/contents')
                                ? 'text-gray-900 font-bold'
                                : 'text-gray-500 font-semibold'
                        }
                    >
                        <Link href="/contents">콘텐츠</Link>
                    </Button>
                </div>
            </header>
            {!hideBottomNav && <BottomNav mapLayout={mapLayout} />}
        </>
    );
}
