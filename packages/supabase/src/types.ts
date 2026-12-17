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
