import type { Database } from "./database.types"

export type { Database } from "./database.types"

export type DaycareRow = Database["public"]["Tables"]["daycares"]["Row"]
export type SigunguRow = Database["public"]["Tables"]["sigungus"]["Row"]
export type DaycareTypeNameRow =
  Database["public"]["Views"]["daycare_type_names"]["Row"]
export type DaycareServiceTypeRow =
  Database["public"]["Views"]["daycare_service_types"]["Row"]
export type DaycareIdRow = Pick<
  DaycareRow,
  "daycare_code" | "data_standard_date" | "sido_name"
>
export type ContentStatsRow =
  Database["public"]["Tables"]["content_stats"]["Row"]
export type PlaygroundRow = Database["public"]["Tables"]["playgrounds"]["Row"]
export type PlaygroundInsert =
  Database["public"]["Tables"]["playgrounds"]["Insert"]
export type PlaygroundUpdate =
  Database["public"]["Tables"]["playgrounds"]["Update"]
export type PlaceRow = Database["public"]["Tables"]["places"]["Row"]
export type PlaceInsert = Database["public"]["Tables"]["places"]["Insert"]
export type PlaceUpdate = Database["public"]["Tables"]["places"]["Update"]

// 운영 리비전 적용 전에도 앱을 검사할 수 있도록 후기의 0005 계약을 정의한다.
export type ReviewDatabase = Database & {
    public: {
        Tables: {
            daycare_reviews: {
                Row: {
                    id: string
                    daycare_code: string
                    body: string
                    status: 'pending' | 'approved' | 'rejected'
                    created_at: string
                    review_day: string
                    browser_key: string
                    network_key: string
                }
                Insert: {
                    daycare_code: string
                    body: string
                    created_at: string
                    browser_key: string
                    network_key: string
                }
                Update: {
                    status: 'approved' | 'rejected'
                }
                Relationships: []
            }
        }
    }
}
