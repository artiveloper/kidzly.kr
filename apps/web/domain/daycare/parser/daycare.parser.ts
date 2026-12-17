import type { DaycareRow } from '@workspace/supabase/types';
import { haversineDistanceKm } from '@/lib/geo';
import type { DaycareListItem, DaycareDetail, DaycareRankingItem, DaycareRecentItem, DaycareCapacityItem, DaycareNearbyItem, DaycareRegionListItem } from '../types';

export type DaycareRankingRow = Pick<DaycareRow,
    | 'daycare_code'
    | 'name'
    | 'sido_name'
    | 'sigungu_name'
    | 'type_name'
    | 'address'
    | 'waiting_child_total'
    | 'capacity'
    | 'current_child_count'
    | 'certified_date'
>;

export type DaycareNearbyRow = Pick<DaycareRow,
    | 'daycare_code'
    | 'name'
    | 'type_name'
    | 'address'
    | 'latitude'
    | 'longitude'
>;

export type DaycareRegionRow = Pick<DaycareRow,
    | 'daycare_code'
    | 'name'
    | 'type_name'
    | 'address'
>;

function toAgeRange(row: DaycareRow): { min: number; max: number } | null {
    const counts = [
        row.class_count_age_0,
        row.class_count_age_1,
        row.class_count_age_2,
        row.class_count_age_3,
        row.class_count_age_4,
        row.class_count_age_5,
    ];
    const present = counts
        .map((count, age) => ({ age, count }))
        .filter(({ count }) => count !== null && count > 0);
    if (present.length === 0) return null;
    const first = present[0];
    const last = present[present.length - 1];
    if (!first || !last) return null;
    return {
        min: first.age,
        max: last.age,
    };
}

export function toDaycareListItem(row: DaycareRow): DaycareListItem {
    return {
        id: row.daycare_code,
        name: row.name,
        address: row.address ?? '',
        phone: row.phone ?? '',
        typeName: row.type_name ?? '',
        latitude: row.latitude ? parseFloat(row.latitude) : null,
        longitude: row.longitude ? parseFloat(row.longitude) : null,
        capacity: row.capacity,
        currentChildCount: row.current_child_count,
        services: row.services ?? null,
        vehicleOperation: row.vehicle_operation ?? null,
        ageRange: toAgeRange(row),
        waitingChildByAge: [
            row.waiting_child_age_0 ?? null,
            row.waiting_child_age_1 ?? null,
            row.waiting_child_age_2 ?? null,
            row.waiting_child_age_3 ?? null,
            row.waiting_child_age_4 ?? null,
            row.waiting_child_age_5 ?? null,
        ],
    };
}

export function toDaycareRankingItem(row: DaycareRankingRow, rank: number): DaycareRankingItem {
    return {
        id: row.daycare_code,
        rank,
        name: row.name,
        sidoName: row.sido_name ?? null,
        sigunguName: row.sigungu_name ?? null,
        typeName: row.type_name ?? '',
        address: row.address ?? '',
        waitingChildTotal: row.waiting_child_total ?? 0,
        capacity: row.capacity,
        currentChildCount: row.current_child_count,
    };
}

export function toDaycareRecentItem(row: DaycareRankingRow, rank: number): DaycareRecentItem {
    return {
        id: row.daycare_code,
        rank,
        name: row.name,
        sidoName: row.sido_name ?? null,
        sigunguName: row.sigungu_name ?? null,
        typeName: row.type_name ?? '',
        address: row.address ?? '',
        certifiedDate: row.certified_date ?? '',
        capacity: row.capacity,
        currentChildCount: row.current_child_count,
    };
}

export function toDaycareCapacityItem(row: DaycareRankingRow, rank: number): DaycareCapacityItem {
    return {
        id: row.daycare_code,
        rank,
        name: row.name,
        sidoName: row.sido_name ?? null,
        sigunguName: row.sigungu_name ?? null,
        typeName: row.type_name ?? '',
        address: row.address ?? '',
        capacity: row.capacity ?? 0,
        currentChildCount: row.current_child_count,
        waitingChildTotal: row.waiting_child_total,
    };
}

export function toDaycareNearbyItem(
    row: DaycareNearbyRow,
    origin: { latitude: number; longitude: number } | null
): DaycareNearbyItem {
    const lat = row.latitude ? parseFloat(row.latitude) : null;
    const lng = row.longitude ? parseFloat(row.longitude) : null;
    const distanceKm =
        origin && lat !== null && lng !== null
            ? haversineDistanceKm(origin.latitude, origin.longitude, lat, lng)
            : null;

    return {
        id: row.daycare_code,
        name: row.name,
        typeName: row.type_name ?? '',
        address: row.address ?? '',
        distanceKm,
    };
}

export function toDaycareRegionListItem(row: DaycareRegionRow): DaycareRegionListItem {
    return {
        id: row.daycare_code,
        name: row.name,
        typeName: row.type_name ?? '',
        address: row.address ?? '',
    };
}

export function toDaycareDetail(row: DaycareRow): DaycareDetail {
    const analysis = row.ai_analysis;
    const summary = analysis && typeof analysis === 'object' && !Array.isArray(analysis) ? analysis.summary : null;

    return {
        id: row.daycare_code,
        name: row.name,
        address: row.address ?? '',
        phone: row.phone ?? '',
        fax: row.fax ?? null,
        typeName: row.type_name ?? '',
        sidoName: row.sido_name ?? null,
        sigunguName: row.sigungu_name ?? null,
        sigunguCode: row.sigungu_code,
        status: row.status ?? '',
        representativeName: row.representative_name ?? null,
        capacity: row.capacity,
        currentChildCount: row.current_child_count,
        nurseryRoomCount: row.nursery_room_count,
        nurseryRoomSize: row.nursery_room_size,
        playgroundCount: row.playground_count,
        cctvCount: row.cctv_count,
        childcareStaffCount: row.childcare_staff_count,
        ageRange: toAgeRange(row),
        latitude: row.latitude ? parseFloat(row.latitude) : null,
        longitude: row.longitude ? parseFloat(row.longitude) : null,
        services: row.services ?? null,
        vehicleOperation: row.vehicle_operation ?? null,
        certifiedDate: row.certified_date ?? null,
        dataStandardDate: row.data_standard_date ?? null,
        syncedAt: row.synced_at ?? null,
        classCountByAge: [
            row.class_count_age_0 ?? null,
            row.class_count_age_1 ?? null,
            row.class_count_age_2 ?? null,
            row.class_count_age_3 ?? null,
            row.class_count_age_4 ?? null,
            row.class_count_age_5 ?? null,
        ],
        classCountInfantMixed: row.class_count_infant_mixed ?? null,
        classCountChildMixed: row.class_count_child_mixed ?? null,
        classCountSpecial: row.class_count_special ?? null,
        childCountByAge: [
            row.child_count_age_0 ?? null,
            row.child_count_age_1 ?? null,
            row.child_count_age_2 ?? null,
            row.child_count_age_3 ?? null,
            row.child_count_age_4 ?? null,
            row.child_count_age_5 ?? null,
        ],
        waitingChildByAge: [
            row.waiting_child_age_0 ?? null,
            row.waiting_child_age_1 ?? null,
            row.waiting_child_age_2 ?? null,
            row.waiting_child_age_3 ?? null,
            row.waiting_child_age_4 ?? null,
            row.waiting_child_age_5 ?? null,
        ],
        childCountInfantMixed: row.child_count_infant_mixed ?? null,
        childCountChildMixed: row.child_count_child_mixed ?? null,
        childCountSpecial: row.child_count_special ?? null,
        staffDirectorCount: row.staff_director_count ?? null,
        staffTeacherCount: row.staff_teacher_count ?? null,
        staffSpecialTeacherCount: row.staff_special_teacher_count ?? null,
        staffTherapistCount: row.staff_therapist_count ?? null,
        staffNutritionistCount: row.staff_nutritionist_count ?? null,
        staffNurseCount: row.staff_nurse_count ?? null,
        staffNursingAssistantCount: row.staff_nursing_assistant_count ?? null,
        staffCookCount: row.staff_cook_count ?? null,
        staffOfficeCount: row.staff_office_count ?? null,
        staffTenure: (
            row.staff_tenure_under_1y !== null ||
            row.staff_tenure_1y_to_2y !== null ||
            row.staff_tenure_2y_to_4y !== null ||
            row.staff_tenure_4y_to_6y !== null ||
            row.staff_tenure_over_6y !== null
        ) ? {
            under1y: row.staff_tenure_under_1y ?? null,
            y1to2: row.staff_tenure_1y_to_2y ?? null,
            y2to4: row.staff_tenure_2y_to_4y ?? null,
            y4to6: row.staff_tenure_4y_to_6y ?? null,
            over6y: row.staff_tenure_over_6y ?? null,
        } : null,
        aiAnalysisSummary: typeof summary === 'string' ? summary : null,
        operatorNote: row.operator_note?.trim() || null,
    };
}
