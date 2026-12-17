export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      alembic_version: {
        Row: {
          version_num: string
        }
        ComputedFields: never
        Insert: {
          version_num: string
        }
        Update: {
          version_num?: string
        }
        Relationships: []
      }
      content_stats: {
        Row: {
          like_count: number
          uuid: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          like_count?: number
          uuid: string
          view_count?: number
        }
        Update: {
          like_count?: number
          uuid?: string
          view_count?: number
        }
        Relationships: []
      }
      daycares: {
        Row: {
          abolished_date: string | null
          address: string | null
          ai_analysis: Json | null
          capacity: number | null
          cctv_count: number | null
          certified_date: string | null
          child_count_age_0: number | null
          child_count_age_1: number | null
          child_count_age_2: number | null
          child_count_age_3: number | null
          child_count_age_4: number | null
          child_count_age_5: number | null
          child_count_child_mixed: number | null
          child_count_infant_child_mixed: number | null
          child_count_infant_mixed: number | null
          child_count_special: number | null
          child_count_total: number | null
          childcare_staff_count: number | null
          class_count_age_0: number | null
          class_count_age_1: number | null
          class_count_age_2: number | null
          class_count_age_3: number | null
          class_count_age_4: number | null
          class_count_age_5: number | null
          class_count_child_mixed: number | null
          class_count_infant_child_mixed: number | null
          class_count_infant_mixed: number | null
          class_count_special: number | null
          class_count_total: number | null
          current_child_count: number | null
          data_standard_date: string | null
          daycare_code: string
          fax: string | null
          homepage: string | null
          latitude: string | null
          longitude: string | null
          name: string
          nursery_room_count: number | null
          nursery_room_size: number | null
          operator_note: string | null
          pause_end_date: string | null
          pause_start_date: string | null
          phone: string | null
          playground_count: number | null
          representative_name: string | null
          services: string | null
          sido_name: string | null
          sigungu_code: string
          sigungu_name: string | null
          staff_cook_count: number | null
          staff_director_count: number | null
          staff_nurse_count: number | null
          staff_nursing_assistant_count: number | null
          staff_nutritionist_count: number | null
          staff_office_count: number | null
          staff_special_teacher_count: number | null
          staff_teacher_count: number | null
          staff_tenure_1y_to_2y: number | null
          staff_tenure_2y_to_4y: number | null
          staff_tenure_4y_to_6y: number | null
          staff_tenure_over_6y: number | null
          staff_tenure_under_1y: number | null
          staff_therapist_count: number | null
          staff_total: number | null
          status: string | null
          synced_at: string
          type_name: string | null
          vehicle_operation: string | null
          waiting_child_age_0: number | null
          waiting_child_age_1: number | null
          waiting_child_age_2: number | null
          waiting_child_age_3: number | null
          waiting_child_age_4: number | null
          waiting_child_age_5: number | null
          waiting_child_age_over_6: number | null
          waiting_child_total: number | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          abolished_date?: string | null
          address?: string | null
          ai_analysis?: Json | null
          capacity?: number | null
          cctv_count?: number | null
          certified_date?: string | null
          child_count_age_0?: number | null
          child_count_age_1?: number | null
          child_count_age_2?: number | null
          child_count_age_3?: number | null
          child_count_age_4?: number | null
          child_count_age_5?: number | null
          child_count_child_mixed?: number | null
          child_count_infant_child_mixed?: number | null
          child_count_infant_mixed?: number | null
          child_count_special?: number | null
          child_count_total?: number | null
          childcare_staff_count?: number | null
          class_count_age_0?: number | null
          class_count_age_1?: number | null
          class_count_age_2?: number | null
          class_count_age_3?: number | null
          class_count_age_4?: number | null
          class_count_age_5?: number | null
          class_count_child_mixed?: number | null
          class_count_infant_child_mixed?: number | null
          class_count_infant_mixed?: number | null
          class_count_special?: number | null
          class_count_total?: number | null
          current_child_count?: number | null
          data_standard_date?: string | null
          daycare_code: string
          fax?: string | null
          homepage?: string | null
          latitude?: string | null
          longitude?: string | null
          name: string
          nursery_room_count?: number | null
          nursery_room_size?: number | null
          operator_note?: string | null
          pause_end_date?: string | null
          pause_start_date?: string | null
          phone?: string | null
          playground_count?: number | null
          representative_name?: string | null
          services?: string | null
          sido_name?: string | null
          sigungu_code: string
          sigungu_name?: string | null
          staff_cook_count?: number | null
          staff_director_count?: number | null
          staff_nurse_count?: number | null
          staff_nursing_assistant_count?: number | null
          staff_nutritionist_count?: number | null
          staff_office_count?: number | null
          staff_special_teacher_count?: number | null
          staff_teacher_count?: number | null
          staff_tenure_1y_to_2y?: number | null
          staff_tenure_2y_to_4y?: number | null
          staff_tenure_4y_to_6y?: number | null
          staff_tenure_over_6y?: number | null
          staff_tenure_under_1y?: number | null
          staff_therapist_count?: number | null
          staff_total?: number | null
          status?: string | null
          synced_at?: string
          type_name?: string | null
          vehicle_operation?: string | null
          waiting_child_age_0?: number | null
          waiting_child_age_1?: number | null
          waiting_child_age_2?: number | null
          waiting_child_age_3?: number | null
          waiting_child_age_4?: number | null
          waiting_child_age_5?: number | null
          waiting_child_age_over_6?: number | null
          waiting_child_total?: number | null
          zip_code?: string | null
        }
        Update: {
          abolished_date?: string | null
          address?: string | null
          ai_analysis?: Json | null
          capacity?: number | null
          cctv_count?: number | null
          certified_date?: string | null
          child_count_age_0?: number | null
          child_count_age_1?: number | null
          child_count_age_2?: number | null
          child_count_age_3?: number | null
          child_count_age_4?: number | null
          child_count_age_5?: number | null
          child_count_child_mixed?: number | null
          child_count_infant_child_mixed?: number | null
          child_count_infant_mixed?: number | null
          child_count_special?: number | null
          child_count_total?: number | null
          childcare_staff_count?: number | null
          class_count_age_0?: number | null
          class_count_age_1?: number | null
          class_count_age_2?: number | null
          class_count_age_3?: number | null
          class_count_age_4?: number | null
          class_count_age_5?: number | null
          class_count_child_mixed?: number | null
          class_count_infant_child_mixed?: number | null
          class_count_infant_mixed?: number | null
          class_count_special?: number | null
          class_count_total?: number | null
          current_child_count?: number | null
          data_standard_date?: string | null
          daycare_code?: string
          fax?: string | null
          homepage?: string | null
          latitude?: string | null
          longitude?: string | null
          name?: string
          nursery_room_count?: number | null
          nursery_room_size?: number | null
          operator_note?: string | null
          pause_end_date?: string | null
          pause_start_date?: string | null
          phone?: string | null
          playground_count?: number | null
          representative_name?: string | null
          services?: string | null
          sido_name?: string | null
          sigungu_code?: string
          sigungu_name?: string | null
          staff_cook_count?: number | null
          staff_director_count?: number | null
          staff_nurse_count?: number | null
          staff_nursing_assistant_count?: number | null
          staff_nutritionist_count?: number | null
          staff_office_count?: number | null
          staff_special_teacher_count?: number | null
          staff_teacher_count?: number | null
          staff_tenure_1y_to_2y?: number | null
          staff_tenure_2y_to_4y?: number | null
          staff_tenure_4y_to_6y?: number | null
          staff_tenure_over_6y?: number | null
          staff_tenure_under_1y?: number | null
          staff_therapist_count?: number | null
          staff_total?: number | null
          status?: string | null
          synced_at?: string
          type_name?: string | null
          vehicle_operation?: string | null
          waiting_child_age_0?: number | null
          waiting_child_age_1?: number | null
          waiting_child_age_2?: number | null
          waiting_child_age_3?: number | null
          waiting_child_age_4?: number | null
          waiting_child_age_5?: number | null
          waiting_child_age_over_6?: number | null
          waiting_child_total?: number | null
          zip_code?: string | null
        }
        Relationships: []
      }
      flyway_schema_history: {
        Row: {
          checksum: number | null
          description: string
          execution_time: number
          installed_by: string
          installed_on: string
          installed_rank: number
          script: string
          success: boolean
          type: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          checksum?: number | null
          description: string
          execution_time: number
          installed_by: string
          installed_on?: string
          installed_rank: number
          script: string
          success: boolean
          type: string
          version?: string | null
        }
        Update: {
          checksum?: number | null
          description?: string
          execution_time?: number
          installed_by?: string
          installed_on?: string
          installed_rank?: number
          script?: string
          success?: boolean
          type?: string
          version?: string | null
        }
        Relationships: []
      }
      places: {
        Row: {
          address: string
          address_detail: string | null
          age_groups: string[]
          closed_days: string
          created_at: string
          has_diaper_table: boolean | null
          has_nursing_room: boolean | null
          has_parking: boolean | null
          id: number
          indoor_outdoor: string
          is_free: boolean
          is_published: boolean
          last_verified_at: string
          latitude: number
          longitude: number
          name: string
          opening_hours: string
          parking_detail: string | null
          place_type: string
          price_detail: string | null
          rating: number | null
          summary: string
          thumbnail_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          address_detail?: string | null
          age_groups?: string[]
          closed_days: string
          created_at?: string
          has_diaper_table?: boolean | null
          has_nursing_room?: boolean | null
          has_parking?: boolean | null
          id?: number
          indoor_outdoor: string
          is_free: boolean
          is_published?: boolean
          last_verified_at: string
          latitude: number
          longitude: number
          name: string
          opening_hours: string
          parking_detail?: string | null
          place_type: string
          price_detail?: string | null
          rating?: number | null
          summary: string
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          address_detail?: string | null
          age_groups?: string[]
          closed_days?: string
          created_at?: string
          has_diaper_table?: boolean | null
          has_nursing_room?: boolean | null
          has_parking?: boolean | null
          id?: number
          indoor_outdoor?: string
          is_free?: boolean
          is_published?: boolean
          last_verified_at?: string
          latitude?: number
          longitude?: number
          name?: string
          opening_hours?: string
          parking_detail?: string | null
          place_type?: string
          price_detail?: string | null
          rating?: number | null
          summary?: string
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      playgrounds: {
        Row: {
          accident_yn: string | null
          address: string | null
          coord_x: number | null
          coord_y: number | null
          deleted_yn: string | null
          emd_code: string | null
          facility_code1: string | null
          facility_code2: string | null
          facility_id: string
          facility_serial_no: string | null
          indoor_outdoor_code: string | null
          install_date: string | null
          install_place_code: string | null
          latitude: number | null
          longitude: number | null
          name: string
          operation_code: string | null
          ownership_code: string | null
          sido_code: string | null
          sigungu_code: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          accident_yn?: string | null
          address?: string | null
          coord_x?: number | null
          coord_y?: number | null
          deleted_yn?: string | null
          emd_code?: string | null
          facility_code1?: string | null
          facility_code2?: string | null
          facility_id: string
          facility_serial_no?: string | null
          indoor_outdoor_code?: string | null
          install_date?: string | null
          install_place_code?: string | null
          latitude?: never
          longitude?: never
          name: string
          operation_code?: string | null
          ownership_code?: string | null
          sido_code?: string | null
          sigungu_code?: string | null
          synced_at?: string
        }
        Update: {
          accident_yn?: string | null
          address?: string | null
          coord_x?: number | null
          coord_y?: number | null
          deleted_yn?: string | null
          emd_code?: string | null
          facility_code1?: string | null
          facility_code2?: string | null
          facility_id?: string
          facility_serial_no?: string | null
          indoor_outdoor_code?: string | null
          install_date?: string | null
          install_place_code?: string | null
          latitude?: never
          longitude?: never
          name?: string
          operation_code?: string | null
          ownership_code?: string | null
          sido_code?: string | null
          sigungu_code?: string | null
          synced_at?: string
        }
        Relationships: []
      }
      sigungu_codes: {
        Row: {
          code: string
          emd_code: string | null
          level: string
          name: string
          sido_code: string
          sigungu_code: string | null
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          emd_code?: string | null
          level: string
          name: string
          sido_code: string
          sigungu_code?: string | null
          synced_at?: string
        }
        Update: {
          code?: string
          emd_code?: string | null
          level?: string
          name?: string
          sido_code?: string
          sigungu_code?: string | null
          synced_at?: string
        }
        Relationships: []
      }
      sigungus: {
        Row: {
          arcode: string
          sidoname: string
          sigunname: string
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          arcode: string
          sidoname: string
          sigunname: string
          synced_at?: string
        }
        Update: {
          arcode?: string
          sidoname?: string
          sigunname?: string
          synced_at?: string
        }
        Relationships: []
      }
      sync_histories: {
        Row: {
          closed_count: number
          error_message: string | null
          finished_at: string | null
          id: number
          started_at: string
          status: string
          sync_type: string
          target_year_month: string | null
          total_count: number
          upsert_count: number
        }
        ComputedFields: never
        Insert: {
          closed_count?: number
          error_message?: string | null
          finished_at?: string | null
          id?: number
          started_at?: string
          status?: string
          sync_type: string
          target_year_month?: string | null
          total_count?: number
          upsert_count?: number
        }
        Update: {
          closed_count?: number
          error_message?: string | null
          finished_at?: string | null
          id?: number
          started_at?: string
          status?: string
          sync_type?: string
          target_year_month?: string | null
          total_count?: number
          upsert_count?: number
        }
        Relationships: []
      }
    }
    Views: {
      daycare_service_types: {
        Row: {
          service_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      daycare_type_names: {
        Row: {
          type_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      increment_view_count: { Args: { p_uuid: string }; Returns: undefined }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      toggle_like: {
        Args: { p_delta: number; p_uuid: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
