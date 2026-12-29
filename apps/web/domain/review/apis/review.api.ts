// 공개된 어린이집 후기를 조회한다.
import { createBrowserClient } from '@workspace/supabase/client';
import type { ReviewDatabase } from '@workspace/supabase/types';

export async function fetchPublishedReviews(daycareId: string) {
    const { data, error } = await createBrowserClient<ReviewDatabase>()
        .from('daycare_reviews')
        .select('id, body, review_day')
        .eq('daycare_code', daycareId)
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
        .order('id')
        .limit(20);
    if (error) throw error;
    return data;
}
