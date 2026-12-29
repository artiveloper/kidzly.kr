'use server';
// 비로그인 후기 입력을 확인하고 브라우저와 IP별 하루 한도를 적용한다.
import { createHmac, randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { cookies, headers } from 'next/headers';
import { insertReview } from '../apis/review-write.api';

const BROWSER_COOKIE = 'kidzly-review-browser';
const KOREAN_DAY = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

async function getReviewIp() {
    const header = process.env.REVIEW_CLIENT_IP_HEADER;
    if (!header) return process.env.NODE_ENV === 'development' ? '127.0.0.1' : null;

    const value = (await headers()).get(header)?.trim();
    if (!value || value.includes('%')) return null;

    const version = isIP(value);
    if (version === 4) return value;
    if (version === 6) {
        const normalized = new URL(`http://[${value}]`).hostname.slice(1, -1);
        const mapped = normalized.match(/^::ffff:([0-9a-f]+):([0-9a-f]+)$/);
        if (!mapped) return normalized;
        const bytes = mapped.slice(1).flatMap((hex) => {
            const pair = Number.parseInt(hex, 16);
            return [pair >> 8, pair & 255];
        });
        return bytes.join('.');
    }
    return null;
}

type SubmitResult = { status: 'error' | 'success'; message: string };

export async function submitReview(daycareId: string, form: FormData): Promise<SubmitResult> {
    const value = form.get('body');
    const body = typeof value === 'string' ? value.trim() : '';
    const length = Array.from(body).length;
    if (length < 10 || length > 1000 || body.includes('\0')) {
        return { status: 'error', message: '후기를 10자 이상 1,000자 이하로 작성해 주세요.' };
    }
    if (!/^[a-zA-Z0-9_-]{1,20}$/.test(daycareId)) {
        return { status: 'error', message: '어린이집을 찾을 수 없어요.' };
    }

    const secret = process.env.REVIEW_HASH_SECRET;
    const ip = await getReviewIp();
    const unavailable: SubmitResult = { status: 'error', message: '지금은 후기를 접수할 수 없어요. 잠시 뒤 다시 시도해 주세요.' };
    if (!secret || !ip) return unavailable;

    const jar = await cookies();
    const saved = jar.get(BROWSER_COOKIE)?.value;
    const browser = saved && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/.test(saved) ? saved : randomUUID();
    const now = new Date();
    const day = KOREAN_DAY.format(now);
    const key = (scope: string, value: string) => createHmac('sha256', secret)
        .update(`${day}:${scope}:${value}`)
        .digest('hex');

    try {
        const { error } = await insertReview({
            daycare_code: daycareId,
            body,
            created_at: now.toISOString(),
            browser_key: key('browser', browser),
            network_key: key('ip', ip),
        });
        if (error?.code === '23505') {
            return { status: 'error', message: '후기는 키즐리 전체에서 하루 한 건만 남길 수 있어요. 한국 시간 자정 이후 다시 작성해 주세요.' };
        }
        if (error?.code === '23503') return { status: 'error', message: '어린이집을 찾을 수 없어요.' };
        if (error) return unavailable;
    } catch {
        return unavailable;
    }

    jar.set(BROWSER_COOKIE, browser, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 30,
    });
    return { status: 'success', message: '후기가 공개됐어요.' };
}
