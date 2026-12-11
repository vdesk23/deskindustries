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
      blog_posts: {
        Row: {
          author_name: string
          category: string
          content_md: string
          cover_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          published: boolean
          published_at: string | null
          slug: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          category?: string
          content_md?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          slug: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_name?: string
          category?: string
          content_md?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          slug?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      follia_appointments: {
        Row: {
          created_at: string
          customer_name: string
          email: string | null
          id: string
          notes: string | null
          phone: string | null
          service_id: string | null
          site_id: string
          slot_at: string
          status: Database["public"]["Enums"]["follia_booking_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          service_id?: string | null
          site_id: string
          slot_at: string
          status?: Database["public"]["Enums"]["follia_booking_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          service_id?: string | null
          site_id?: string
          slot_at?: string
          status?: Database["public"]["Enums"]["follia_booking_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_appointments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "follia_services"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follia_appointments_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_custom_domain_requests: {
        Row: {
          created_at: string
          id: string
          include_full_assistance: boolean
          notes: string | null
          requested_domain: string
          site_id: string
          status: Database["public"]["Enums"]["follia_domain_request_status"]
          stripe_session_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          include_full_assistance?: boolean
          notes?: string | null
          requested_domain: string
          site_id: string
          status?: Database["public"]["Enums"]["follia_domain_request_status"]
          stripe_session_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          include_full_assistance?: boolean
          notes?: string | null
          requested_domain?: string
          site_id?: string
          status?: Database["public"]["Enums"]["follia_domain_request_status"]
          stripe_session_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_custom_domain_requests_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_menu_items: {
        Row: {
          available: boolean
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          name: string
          position: number
          price_cents: number | null
          site_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          position?: number
          price_cents?: number | null
          site_id: string
          updated_at?: string
        }
        Update: {
          available?: boolean
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          position?: number
          price_cents?: number | null
          site_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_menu_items_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          in_stock: boolean
          name: string
          position: number
          price_display: string | null
          site_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          in_stock?: boolean
          name: string
          position?: number
          price_display?: string | null
          site_id: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          in_stock?: boolean
          name?: string
          position?: number
          price_display?: string | null
          site_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_products_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_services: {
        Row: {
          bookable: boolean
          created_at: string
          description: string | null
          duration_minutes: number | null
          id: string
          name: string
          position: number
          price_cents: number | null
          site_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bookable?: boolean
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          name: string
          position?: number
          price_cents?: number | null
          site_id: string
          updated_at?: string
        }
        Update: {
          bookable?: boolean
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          id?: string
          name?: string
          position?: number
          price_cents?: number | null
          site_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_services_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_sites: {
        Row: {
          business_data: NonNullable<Json>
          business_type: Database["public"]["Enums"]["follia_business_type"]
          claimed_at: string | null
          config: NonNullable<Json>
          created_at: string
          custom_domain: string | null
          has_full_assistance: boolean
          id: string
          internal_notes: string | null
          lead_email: string
          plan: Database["public"]["Enums"]["follia_plan"] | null
          published_url: string | null
          request_status: Database["public"]["Enums"]["follia_request_status"]
          status: Database["public"]["Enums"]["follia_site_status"]
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subdomain: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          business_data?: NonNullable<Json>
          business_type?: Database["public"]["Enums"]["follia_business_type"]
          claimed_at?: string | null
          config?: NonNullable<Json>
          created_at?: string
          custom_domain?: string | null
          has_full_assistance?: boolean
          id?: string
          internal_notes?: string | null
          lead_email: string
          plan?: Database["public"]["Enums"]["follia_plan"] | null
          published_url?: string | null
          request_status?: Database["public"]["Enums"]["follia_request_status"]
          status?: Database["public"]["Enums"]["follia_site_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subdomain: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          business_data?: NonNullable<Json>
          business_type?: Database["public"]["Enums"]["follia_business_type"]
          claimed_at?: string | null
          config?: NonNullable<Json>
          created_at?: string
          custom_domain?: string | null
          has_full_assistance?: boolean
          id?: string
          internal_notes?: string | null
          lead_email?: string
          plan?: Database["public"]["Enums"]["follia_plan"] | null
          published_url?: string | null
          request_status?: Database["public"]["Enums"]["follia_request_status"]
          status?: Database["public"]["Enums"]["follia_site_status"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subdomain?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      follia_table_bookings: {
        Row: {
          created_at: string
          customer_name: string
          email: string | null
          id: string
          notes: string | null
          party_size: number
          phone: string | null
          site_id: string
          slot_at: string
          status: Database["public"]["Enums"]["follia_booking_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          email?: string | null
          id?: string
          notes?: string | null
          party_size: number
          phone?: string | null
          site_id: string
          slot_at: string
          status?: Database["public"]["Enums"]["follia_booking_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          email?: string | null
          id?: string
          notes?: string | null
          party_size?: number
          phone?: string | null
          site_id?: string
          slot_at?: string
          status?: Database["public"]["Enums"]["follia_booking_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_table_bookings_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_ticket_messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          is_staff: boolean
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          is_staff?: boolean
          ticket_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          is_staff?: boolean
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "follia_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      follia_tickets: {
        Row: {
          amount_cents: number | null
          attachments: NonNullable<Json>
          category: Database["public"]["Enums"]["follia_ticket_category"]
          created_at: string
          customer_email: string | null
          id: string
          paid_at: string | null
          priority: string
          requires_payment: boolean
          site_id: string
          status: Database["public"]["Enums"]["follia_ticket_status"]
          stripe_session_id: string | null
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          attachments?: NonNullable<Json>
          category?: Database["public"]["Enums"]["follia_ticket_category"]
          created_at?: string
          customer_email?: string | null
          id?: string
          paid_at?: string | null
          priority?: string
          requires_payment?: boolean
          site_id: string
          status?: Database["public"]["Enums"]["follia_ticket_status"]
          stripe_session_id?: string | null
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_cents?: number | null
          attachments?: NonNullable<Json>
          category?: Database["public"]["Enums"]["follia_ticket_category"]
          created_at?: string
          customer_email?: string | null
          id?: string
          paid_at?: string | null
          priority?: string
          requires_payment?: boolean
          site_id?: string
          status?: Database["public"]["Enums"]["follia_ticket_status"]
          stripe_session_id?: string | null
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follia_tickets_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "follia_sites"
            referencedColumns: ["id"]
          },
        ]
      }
      landing_contacts: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: string
          last_name: string
          line: string
          phone: string
          utm: NonNullable<Json>
          variant: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          first_name: string
          id?: string
          last_name: string
          line: string
          phone: string
          utm?: NonNullable<Json>
          variant?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          line?: string
          phone?: string
          utm?: NonNullable<Json>
          variant?: string | null
        }
        Relationships: []
      }
      landing_requests: {
        Row: {
          answers: NonNullable<Json>
          contact_id: string
          created_at: string
          id: string
          line: string
          notes: string | null
          preferred_slot: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          contact_id: string
          created_at?: string
          id?: string
          line: string
          notes?: string | null
          preferred_slot?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          contact_id?: string
          created_at?: string
          id?: string
          line?: string
          notes?: string | null
          preferred_slot?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "landing_requests_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "landing_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_requests: {
        Row: {
          business: string | null
          coaching_focus: string | null
          company_resources: string | null
          contact_preference: string
          created_at: string
          email: string
          expected_goals: string[]
          has_social: string
          has_website: string
          id: string
          looking_for: string
          message: string | null
          name: string
          phone: string | null
          sector: string
          selected_services: string[]
          social_links: string | null
          social_needs: string[]
          status: string
          updated_at: string
          user_id: string | null
          web_needs: string[]
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          business?: string | null
          coaching_focus?: string | null
          company_resources?: string | null
          contact_preference?: string
          created_at?: string
          email: string
          expected_goals?: string[]
          has_social?: string
          has_website?: string
          id?: string
          looking_for: string
          message?: string | null
          name: string
          phone?: string | null
          sector: string
          selected_services?: string[]
          social_links?: string | null
          social_needs?: string[]
          status?: string
          updated_at?: string
          user_id?: string | null
          web_needs?: string[]
          website_url?: string | null
        }
        Update: {
          business?: string | null
          coaching_focus?: string | null
          company_resources?: string | null
          contact_preference?: string
          created_at?: string
          email?: string
          expected_goals?: string[]
          has_social?: string
          has_website?: string
          id?: string
          looking_for?: string
          message?: string | null
          name?: string
          phone?: string | null
          sector?: string
          selected_services?: string[]
          social_links?: string | null
          social_needs?: string[]
          status?: string
          updated_at?: string
          user_id?: string | null
          web_needs?: string[]
          website_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      purchases: {
        Row: {
          amount_total: number | null
          created_at: string
          currency: string | null
          customer_email: string
          environment: string
          id: string
          mode: string | null
          price_id: string | null
          product_id: string | null
          stripe_customer_id: string | null
          stripe_session_id: string
          stripe_subscription_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_total?: number | null
          created_at?: string
          currency?: string | null
          customer_email: string
          environment?: string
          id?: string
          mode?: string | null
          price_id?: string | null
          product_id?: string | null
          stripe_customer_id?: string | null
          stripe_session_id: string
          stripe_subscription_id?: string | null
          user_id?: string | null
        }
        Update: {
          amount_total?: number | null
          created_at?: string
          currency?: string | null
          customer_email?: string
          environment?: string
          id?: string
          mode?: string | null
          price_id?: string | null
          product_id?: string | null
          stripe_customer_id?: string | null
          stripe_session_id?: string
          stripe_subscription_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      seo_optimizer_extra_credits: {
        Row: {
          consumed_at: string | null
          created_at: string
          id: string
          stripe_session_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          id?: string
          stripe_session_id?: string | null
          user_id: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          id?: string
          stripe_session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      seo_optimizer_usage: {
        Row: {
          created_at: string
          extra_credit_id: string | null
          id: string
          input_chars: number
          is_extra: boolean
          output_chars: number
          period_month: string
          preview: string | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extra_credit_id?: string | null
          id?: string
          input_chars?: number
          is_extra?: boolean
          output_chars?: number
          period_month?: string
          preview?: string | null
          title?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          extra_credit_id?: string | null
          id?: string
          input_chars?: number
          is_extra?: boolean
          output_chars?: number
          period_month?: string
          preview?: string | null
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          customer_email: string
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          customer_email: string
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          customer_email?: string
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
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
      [_ in never]: never
    }
    Functions: {
      get_seo_quota: { Args: { _user_id: string }; Returns: Json }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_follia_site_live: { Args: { _site_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "unlimited"
      follia_booking_status: "pending" | "confirmed" | "declined" | "cancelled"
      follia_business_type:
        | "restaurant"
        | "retail_shop"
        | "barbershop_salon"
        | "professional"
        | "other"
      follia_domain_request_status:
        | "pending_payment"
        | "paid"
        | "configuring"
        | "live"
        | "cancelled"
      follia_plan: "basic_19" | "with_setup_297"
      follia_request_status:
        | "new"
        | "in_progress"
        | "awaiting_payment"
        | "live"
        | "archived"
      follia_site_status:
        | "draft"
        | "awaiting_payment"
        | "in_review"
        | "live"
        | "suspended"
      follia_ticket_category:
        | "general"
        | "edit_request"
        | "bug"
        | "billing"
        | "domain"
        | "branding"
        | "copy"
      follia_ticket_status:
        | "open"
        | "in_progress"
        | "resolved"
        | "closed"
        | "awaiting_payment"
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
      app_role: ["admin", "unlimited"],
      follia_booking_status: ["pending", "confirmed", "declined", "cancelled"],
      follia_business_type: [
        "restaurant",
        "retail_shop",
        "barbershop_salon",
        "professional",
        "other",
      ],
      follia_domain_request_status: [
        "pending_payment",
        "paid",
        "configuring",
        "live",
        "cancelled",
      ],
      follia_plan: ["basic_19", "with_setup_297"],
      follia_request_status: [
        "new",
        "in_progress",
        "awaiting_payment",
        "live",
        "archived",
      ],
      follia_site_status: [
        "draft",
        "awaiting_payment",
        "in_review",
        "live",
        "suspended",
      ],
      follia_ticket_category: [
        "general",
        "edit_request",
        "bug",
        "billing",
        "domain",
        "branding",
        "copy",
      ],
      follia_ticket_status: [
        "open",
        "in_progress",
        "resolved",
        "closed",
        "awaiting_payment",
      ],
    },
  },
} as const
