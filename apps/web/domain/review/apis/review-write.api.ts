import 'server-only';
// 서버에서 새 어린이집 후기를 저장한다.
import { createReviewWriter } from '@workspace/supabase/server';
import type { ReviewDatabase } from '@workspace/supabase/types';

export async function insertReview(review: ReviewDatabase['public']['Tables']['daycare_reviews']['Insert']) {
    return createReviewWriter().from('daycare_reviews').insert(review);
}
