// 어린이집별 공개 후기 캐시 키를 정의한다.
export const reviewQueryKeys = {
    published: (daycareId: string) => ['daycare-reviews', daycareId] as const,
};
