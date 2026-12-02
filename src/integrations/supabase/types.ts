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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      analytics: {
        Row: {
          created_at: string
          dispositivo: string | null
          evento: string
          id: string
          metadata: Json | null
          navegador: string | null
          pagina: string | null
          session_id: string | null
          sistema_operativo: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dispositivo?: string | null
          evento: string
          id?: string
          metadata?: Json | null
          navegador?: string | null
          pagina?: string | null
          session_id?: string | null
          sistema_operativo?: string | null
        }
        Update: {
          created_at?: string
          dispositivo?: string | null
          evento?: string
          id?: string
          metadata?: Json | null
          navegador?: string | null
          pagina?: string | null
          session_id?: string | null
          sistema_operativo?: string | null
        }
        Relationships: []
      }
      asesores: {
        Row: {
          correo: string
          created_at: string
          estado: string
          estado_op: Database["public"]["Enums"]["asesor_estado"]
          hora_fin: string
          hora_inicio: string
          id: string
          is_online: boolean
          last_assigned_at: string | null
          last_seen_at: string | null
          max_capacidad: number
          nombre: string
          pausa_fin: string | null
          pausa_inicio: string | null
          sede_id: string | null
          soft_capacidad: number
          tiempo_promedio_min: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          correo: string
          created_at?: string
          estado?: string
          estado_op?: Database["public"]["Enums"]["asesor_estado"]
          hora_fin?: string
          hora_inicio?: string
          id?: string
          is_online?: boolean
          last_assigned_at?: string | null
          last_seen_at?: string | null
          max_capacidad?: number
          nombre: string
          pausa_fin?: string | null
          pausa_inicio?: string | null
          sede_id?: string | null
          soft_capacidad?: number
          tiempo_promedio_min?: number
          user_id?: string | null
        }
        Update: {
          correo?: string
          created_at?: string
          estado?: string
          estado_op?: Database["public"]["Enums"]["asesor_estado"]
          hora_fin?: string
          hora_inicio?: string
          id?: string
          is_online?: boolean
          last_assigned_at?: string | null
          last_seen_at?: string | null
          max_capacidad?: number
          nombre?: string
          pausa_fin?: string | null
          pausa_inicio?: string | null
          sede_id?: string | null
          soft_capacidad?: number
          tiempo_promedio_min?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "asesores_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_logs: {
        Row: {
          asesor_id: string | null
          capacidad: number | null
          carga_al_asignar: number | null
          created_at: string
          detalle: Json | null
          fallback: boolean
          id: string
          motivo: string
          sede_id: string | null
          tiempo_promedio_min: number | null
          turno_id: string | null
        }
        ComputedFields: never
        Insert: {
          asesor_id?: string | null
          capacidad?: number | null
          carga_al_asignar?: number | null
          created_at?: string
          detalle?: Json | null
          fallback?: boolean
          id?: string
          motivo: string
          sede_id?: string | null
          tiempo_promedio_min?: number | null
          turno_id?: string | null
        }
        Update: {
          asesor_id?: string | null
          capacidad?: number | null
          carga_al_asignar?: number | null
          created_at?: string
          detalle?: Json | null
          fallback?: boolean
          id?: string
          motivo?: string
          sede_id?: string | null
          tiempo_promedio_min?: number | null
          turno_id?: string | null
        }
        Relationships: []
      }
      encuestas_satisfaccion: {
        Row: {
          asesor_id: string | null
          atencion_score: number | null
          comentario: string | null
          created_at: string
          id: string
          proceso_financiero_score: number | null
          rating: number
          recomendaria_score: number | null
          resolvio_dudas: boolean | null
          sede_id: string | null
          tiempo_espera_score: number | null
          turno_id: string
        }
        ComputedFields: never
        Insert: {
          asesor_id?: string | null
          atencion_score?: number | null
          comentario?: string | null
          created_at?: string
          id?: string
          proceso_financiero_score?: number | null
          rating: number
          recomendaria_score?: number | null
          resolvio_dudas?: boolean | null
          sede_id?: string | null
          tiempo_espera_score?: number | null
          turno_id: string
        }
        Update: {
          asesor_id?: string | null
          atencion_score?: number | null
          comentario?: string | null
          created_at?: string
          id?: string
          proceso_financiero_score?: number | null
          rating?: number
          recomendaria_score?: number | null
          resolvio_dudas?: boolean | null
          sede_id?: string | null
          tiempo_espera_score?: number | null
          turno_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "encuestas_satisfaccion_asesor_id_fkey"
            columns: ["asesor_id"]
            isOneToOne: false
            referencedRelation: "asesores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encuestas_satisfaccion_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "encuestas_satisfaccion_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: true
            referencedRelation: "encuesta_modal_audit"
            referencedColumns: ["turno_id"]
          },
          {
            foreignKeyName: "encuestas_satisfaccion_turno_id_fkey"
            columns: ["turno_id"]
            isOneToOne: true
            referencedRelation: "turnos"
            referencedColumns: ["id"]
          },
        ]
      }
      financiaciones: {
        Row: {
          created_at: string
          cuotas: number | null
          estado: Database["public"]["Enums"]["financiacion_estado"]
          firma_fecha: string | null
          firmado: boolean
          id: string
          monto_solicitado: number | null
          observaciones: string | null
          turno_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cuotas?: number | null
          estado?: Database["public"]["Enums"]["financiacion_estado"]
          firma_fecha?: string | null
          firmado?: boolean
          id?: string
          monto_solicitado?: number | null
          observaciones?: string | null
          turno_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cuotas?: number | null
          estado?: Database["public"]["Enums"]["financiacion_estado"]
          firma_fecha?: string | null
          firmado?: boolean
          id?: string
          monto_solicitado?: number | null
          observaciones?: string | null
          turno_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sedes: {
        Row: {
          activa: boolean
          codigo: string
          created_at: string
          id: string
          nombre: string
        }
        ComputedFields: never
        Insert: {
          activa?: boolean
          codigo: string
          created_at?: string
          id?: string
          nombre: string
        }
        Update: {
          activa?: boolean
          codigo?: string
          created_at?: string
          id?: string
          nombre?: string
        }
        Relationships: []
      }
      turno_diario_counters: {
        Row: {
          created_at: string
          fecha: string
          ultimo_numero: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fecha: string
          ultimo_numero?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          fecha?: string
          ultimo_numero?: number
          updated_at?: string
        }
        Relationships: []
      }
      turno_observaciones: {
        Row: {
          autor_nombre: string
          autor_rol: string
          autor_user_id: string
          created_at: string
          id: string
          texto: string
          turno_id: string
        }
        ComputedFields: never
        Insert: {
          autor_nombre: string
          autor_rol?: string
          autor_user_id: string
          created_at?: string
          id?: string
          texto: string
          turno_id: string
        }
        Update: {
          autor_nombre?: string
          autor_rol?: string
          autor_user_id?: string
          created_at?: string
          id?: string
          texto?: string
          turno_id?: string
        }
        Relationships: []
      }
      turnos: {
        Row: {
          asesor_id: string | null
          atencion_fin: string | null
          atencion_inicio: string | null
          auto_cancelado: boolean
          carrera: string | null
          correo: string | null
          created_at: string
          credito_solicitado: boolean
          credito_solicitado_at: string | null
          credito_solicitado_por: string | null
          documento_identidad: string | null
          encuesta_modal_shown_at: string | null
          estado: string
          firmado: boolean
          firmado_at: string | null
          firmado_por: string | null
          id: string
          idempotency_key: string | null
          is_cross_branch: boolean
          last_activity_at: string
          nombre: string
          numero: number
          observaciones: string | null
          pausado_at: string | null
          prioridad: string
          sede_id: string | null
          semestre: number | null
          simulacion_valor: number | null
          telefono: string
          tiempo_espera: number | null
          tipificacion: string
          turno_fecha: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asesor_id?: string | null
          atencion_fin?: string | null
          atencion_inicio?: string | null
          auto_cancelado?: boolean
          carrera?: string | null
          correo?: string | null
          created_at?: string
          credito_solicitado?: boolean
          credito_solicitado_at?: string | null
          credito_solicitado_por?: string | null
          documento_identidad?: string | null
          encuesta_modal_shown_at?: string | null
          estado?: string
          firmado?: boolean
          firmado_at?: string | null
          firmado_por?: string | null
          id?: string
          idempotency_key?: string | null
          is_cross_branch?: boolean
          last_activity_at?: string
          nombre: string
          numero?: number
          observaciones?: string | null
          pausado_at?: string | null
          prioridad?: string
          sede_id?: string | null
          semestre?: number | null
          simulacion_valor?: number | null
          telefono: string
          tiempo_espera?: number | null
          tipificacion: string
          turno_fecha: string
          updated_at?: string
        }
        Update: {
          asesor_id?: string | null
          atencion_fin?: string | null
          atencion_inicio?: string | null
          auto_cancelado?: boolean
          carrera?: string | null
          correo?: string | null
          created_at?: string
          credito_solicitado?: boolean
          credito_solicitado_at?: string | null
          credito_solicitado_por?: string | null
          documento_identidad?: string | null
          encuesta_modal_shown_at?: string | null
          estado?: string
          firmado?: boolean
          firmado_at?: string | null
          firmado_por?: string | null
          id?: string
          idempotency_key?: string | null
          is_cross_branch?: boolean
          last_activity_at?: string
          nombre?: string
          numero?: number
          observaciones?: string | null
          pausado_at?: string | null
          prioridad?: string
          sede_id?: string | null
          semestre?: number | null
          simulacion_valor?: number | null
          telefono?: string
          tiempo_espera?: number | null
          tipificacion?: string
          turno_fecha?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "turnos_asesor_id_fkey"
            columns: ["asesor_id"]
            isOneToOne: false
            referencedRelation: "asesores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turnos_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      encuesta_modal_audit: {
        Row: {
          asesor_id: string | null
          asesor_nombre: string | null
          atencion_fin: string | null
          atencion_inicio: string | null
          created_at: string | null
          encuesta_modal_shown_at: string | null
          estado: string | null
          modal_shown: boolean | null
          numero: number | null
          sede_codigo: string | null
          sede_id: string | null
          sede_nombre: string | null
          turno_fecha: string | null
          turno_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "turnos_asesor_id_fkey"
            columns: ["asesor_id"]
            isOneToOne: false
            referencedRelation: "asesores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "turnos_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      add_turno_observacion: {
        Args: { p_texto: string; p_turno_id: string }
        Returns: string
      }
      admin_asesoras_resumen: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_cola_lra: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_kpis_globales: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_metricas_operativas:
        | { Args: Record<PropertyKey, never>; Returns: Json }
        | { Args: { p_from: string; p_to: string }; Returns: Json }
      admin_satisfaccion_resumen: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_sedes_resumen: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_set_sede_asesora: {
        Args: { p_asesor_id: string; p_sede_id: string }
        Returns: undefined
      }
      admin_usuarios_resumen: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      asesor_heartbeat: { Args: Record<PropertyKey, never>; Returns: undefined }
      assign_advisor: { Args: { p_sede_id?: string }; Returns: string }
      call_next_turno: { Args: Record<PropertyKey, never>; Returns: string }
      cleanup_abandoned_turnos: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      finish_atencion: {
        Args: { p_observaciones?: string; p_turno_id: string }
        Returns: undefined
      }
      get_encuesta_modal_audit: {
        Args: { p_turno_id?: string }
        Returns: {
          asesor_id: string | null
          asesor_nombre: string | null
          atencion_fin: string | null
          atencion_inicio: string | null
          created_at: string | null
          encuesta_modal_shown_at: string | null
          estado: string | null
          modal_shown: boolean | null
          numero: number | null
          sede_codigo: string | null
          sede_id: string | null
          sede_nombre: string | null
          turno_fecha: string | null
          turno_id: string | null
          updated_at: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "encuesta_modal_audit"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_turno_detalle: { Args: { p_turno_id: string }; Returns: Json }
      get_turno_publico: {
        Args: { p_id: string }
        Returns: {
          asesor_id: string
          asesor_nombre: string
          atencion_fin: string
          atencion_inicio: string
          estado: string
          id: string
          is_cross_branch: boolean
          numero: number
          personas_delante: number
          tiempo_estimado_min: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_asesora: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_my_turno: { Args: { _turno_id: string }; Returns: boolean }
      is_within_business_hours: { Args: { p_ts?: string }; Returns: boolean }
      mark_credito_solicitado: {
        Args: { p_solicitado: boolean; p_turno_id: string }
        Returns: undefined
      }
      mark_encuesta_modal_shown: {
        Args: { p_turno_id: string }
        Returns: boolean
      }
      mark_firma_estudiante: {
        Args: { p_firmado: boolean; p_turno_id: string }
        Returns: undefined
      }
      reassign_pending: { Args: { p_asesor_id: string }; Returns: number }
      request_turno:
        | {
            Args: {
              p_correo: string
              p_nombre: string
              p_simulacion_valor?: number
              p_telefono: string
              p_tipificacion: string
            }
            Returns: {
              id: string
              numero: number
            }[]
          }
        | {
            Args: {
              p_carrera?: string
              p_correo: string
              p_nombre: string
              p_semestre?: number
              p_simulacion_valor?: number
              p_telefono: string
              p_tipificacion: string
            }
            Returns: {
              asesor_id: string
              asesor_nombre: string
              id: string
              numero: number
              personas_delante: number
              tiempo_estimado_min: number
            }[]
          }
        | {
            Args: {
              p_carrera?: string
              p_correo: string
              p_nombre: string
              p_sede_id?: string
              p_semestre?: number
              p_simulacion_valor?: number
              p_telefono: string
              p_tipificacion: string
            }
            Returns: {
              asesor_id: string
              asesor_nombre: string
              id: string
              numero: number
              personas_delante: number
              tiempo_estimado_min: number
            }[]
          }
        | {
            Args: {
              p_carrera?: string
              p_correo: string
              p_idempotency_key?: string
              p_nombre: string
              p_sede_id?: string
              p_semestre?: number
              p_simulacion_valor?: number
              p_telefono: string
              p_tipificacion: string
            }
            Returns: {
              alerta_saturacion: boolean
              asesor_id: string
              asesor_nombre: string
              id: string
              is_cross_branch: boolean
              numero: number
              personas_delante: number
              tiempo_estimado_min: number
            }[]
          }
      set_asesor_estado: {
        Args: { p_estado: Database["public"]["Enums"]["asesor_estado"] }
        Returns: undefined
      }
      set_turno_documento: {
        Args: { p_documento: string; p_turno_id: string }
        Returns: undefined
      }
      start_atencion: { Args: { p_turno_id: string }; Returns: undefined }
      take_turno: {
        Args: { p_turno_id: string }
        Returns: {
          asesor_id: string
          id: string
          numero: number
        }[]
      }
      touch_turno: { Args: { p_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "colaborador" | "superadmin"
      asesor_estado:
        | "disponible"
        | "ocupada"
        | "en_llamada"
        | "en_pausa"
        | "almuerzo"
        | "offline"
        | "jornada_finalizada"
      financiacion_estado:
        | "pendiente"
        | "en_revision"
        | "aprobado"
        | "rechazado"
        | "req_documentos"
        | "en_firma"
        | "finalizado"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "colaborador", "superadmin"],
      asesor_estado: [
        "disponible",
        "ocupada",
        "en_llamada",
        "en_pausa",
        "almuerzo",
        "offline",
        "jornada_finalizada",
      ],
      financiacion_estado: [
        "pendiente",
        "en_revision",
        "aprobado",
        "rechazado",
        "req_documentos",
        "en_firma",
        "finalizado",
      ],
    },
  },
} as const
