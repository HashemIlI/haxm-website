import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('ar', 'en');
  CREATE TYPE "public"."enum_services_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_services_size" AS ENUM('normal', 'wide');
  CREATE TYPE "public"."enum_sectors_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'won', 'closed');
  CREATE TYPE "public"."enum_homepage_blocks_problem_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_homepage_blocks_trust_points_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('linkedin', 'x', 'github', 'instagram', 'youtube', 'facebook');
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum_services_icon" DEFAULT 'sparkles',
  	"image_id" integer,
  	"size" "enum_services_size" DEFAULT 'normal',
  	"order" numeric DEFAULT 0,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_locales" (
  	"title" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"outcome" varchar,
  	"proof" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "sectors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum_sectors_icon" DEFAULT 'sparkles',
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "sectors_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "use_cases" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "use_cases_locales" (
  	"title" varchar NOT NULL,
  	"tag" varchar,
  	"problem" varchar NOT NULL,
  	"solution" varchar NOT NULL,
  	"result" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" numeric DEFAULT 0,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"hero_image_id" integer,
  	"show_in_footer" boolean DEFAULT true,
  	"published" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar NOT NULL,
  	"content" jsonb,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_placeholder" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_wide_url" varchar,
  	"sizes_wide_width" numeric,
  	"sizes_wide_height" numeric,
  	"sizes_wide_mime_type" varchar,
  	"sizes_wide_filesize" numeric,
  	"sizes_wide_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"company" varchar,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"service" varchar,
  	"message" varchar NOT NULL,
  	"status" "enum_leads_status" DEFAULT 'new',
  	"locale" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer,
  	"sectors_id" integer,
  	"use_cases_id" integer,
  	"faqs_id" integer,
  	"pages_id" integer,
  	"media_id" integer,
  	"leads_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_highlights_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'top',
  	"hidden" boolean DEFAULT false,
  	"primary_href" varchar,
  	"secondary_href" varchar,
  	"show_animated_logo" boolean DEFAULT true,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"headline" varchar NOT NULL,
  	"subheadline" varchar,
  	"primary_label" varchar,
  	"secondary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_problem_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_homepage_blocks_problem_items_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "homepage_blocks_problem_items_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_problem" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'problem',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_problem_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'services',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_services_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_live_demo_knowledge" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_live_demo_knowledge_locales" (
  	"question" varchar NOT NULL,
  	"keywords" varchar,
  	"answer" varchar NOT NULL,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_live_demo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'demo',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_live_demo_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"company_name" varchar,
  	"disclaimer" varchar,
  	"input_placeholder" varchar,
  	"greeting" varchar,
  	"fallback_answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_how_we_work_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_homepage_blocks_how_we_work_steps_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "homepage_blocks_how_we_work_steps_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_how_we_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'how-we-work',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_how_we_work_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'sectors',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_sectors_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'use-cases',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_use_cases_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"problem_label" varchar,
  	"solution_label" varchar,
  	"result_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_why_us_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_why_us_points_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_why_us" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'why-us',
  	"hidden" boolean DEFAULT false,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_why_us_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_trust_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_homepage_blocks_trust_points_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "homepage_blocks_trust_points_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'trust',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_trust_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'faq',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'cta',
  	"hidden" boolean DEFAULT false,
  	"primary_href" varchar,
  	"show_whats_app" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_cta_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"primary_label" varchar,
  	"whats_app_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'contact',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_contact_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"labels_name" varchar,
  	"labels_company" varchar,
  	"labels_email" varchar,
  	"labels_phone" varchar,
  	"labels_service" varchar,
  	"labels_message" varchar,
  	"labels_submit" varchar,
  	"labels_success" varchar,
  	"labels_error" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_og_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_locales" (
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_nav_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_nav_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_override_id" integer,
  	"header_cta_href" varchar,
  	"email" varchar,
  	"whatsapp_number" varchar,
  	"show_floating_whats_app" boolean DEFAULT true,
  	"og_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"site_name" varchar DEFAULT 'HAXM.AI',
  	"tagline" varchar,
  	"header_cta_label" varchar,
  	"whatsapp_message" varchar,
  	"location" varchar,
  	"footer_text" varchar,
  	"copyright" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "services" ADD CONSTRAINT "services_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sectors" ADD CONSTRAINT "sectors_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sectors_locales" ADD CONSTRAINT "sectors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "use_cases" ADD CONSTRAINT "use_cases_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "use_cases_locales" ADD CONSTRAINT "use_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sectors_fk" FOREIGN KEY ("sectors_id") REFERENCES "public"."sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_use_cases_fk" FOREIGN KEY ("use_cases_id") REFERENCES "public"."use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_highlights" ADD CONSTRAINT "homepage_blocks_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_highlights_locales" ADD CONSTRAINT "homepage_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_locales" ADD CONSTRAINT "homepage_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_problem_items" ADD CONSTRAINT "homepage_blocks_problem_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_problem"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_problem_items_locales" ADD CONSTRAINT "homepage_blocks_problem_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_problem_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_problem" ADD CONSTRAINT "homepage_blocks_problem_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_problem_locales" ADD CONSTRAINT "homepage_blocks_problem_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_problem"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_services" ADD CONSTRAINT "homepage_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_services_locales" ADD CONSTRAINT "homepage_blocks_services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_live_demo_knowledge" ADD CONSTRAINT "homepage_blocks_live_demo_knowledge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_live_demo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_live_demo_knowledge_locales" ADD CONSTRAINT "homepage_blocks_live_demo_knowledge_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_live_demo_knowledge"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_live_demo" ADD CONSTRAINT "homepage_blocks_live_demo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_live_demo_locales" ADD CONSTRAINT "homepage_blocks_live_demo_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_live_demo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_how_we_work_steps" ADD CONSTRAINT "homepage_blocks_how_we_work_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_how_we_work_steps_locales" ADD CONSTRAINT "homepage_blocks_how_we_work_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_how_we_work_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_how_we_work" ADD CONSTRAINT "homepage_blocks_how_we_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_how_we_work_locales" ADD CONSTRAINT "homepage_blocks_how_we_work_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_sectors" ADD CONSTRAINT "homepage_blocks_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_sectors_locales" ADD CONSTRAINT "homepage_blocks_sectors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_use_cases" ADD CONSTRAINT "homepage_blocks_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_use_cases_locales" ADD CONSTRAINT "homepage_blocks_use_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_why_us_points" ADD CONSTRAINT "homepage_blocks_why_us_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_why_us"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_why_us_points_locales" ADD CONSTRAINT "homepage_blocks_why_us_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_why_us_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_why_us" ADD CONSTRAINT "homepage_blocks_why_us_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_why_us" ADD CONSTRAINT "homepage_blocks_why_us_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_why_us_locales" ADD CONSTRAINT "homepage_blocks_why_us_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_why_us"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust_points" ADD CONSTRAINT "homepage_blocks_trust_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust_points_locales" ADD CONSTRAINT "homepage_blocks_trust_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_trust_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust" ADD CONSTRAINT "homepage_blocks_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_trust_locales" ADD CONSTRAINT "homepage_blocks_trust_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_faq" ADD CONSTRAINT "homepage_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_faq_locales" ADD CONSTRAINT "homepage_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta" ADD CONSTRAINT "homepage_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_locales" ADD CONSTRAINT "homepage_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_contact" ADD CONSTRAINT "homepage_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_contact_locales" ADD CONSTRAINT "homepage_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage" ADD CONSTRAINT "homepage_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_nav_links" ADD CONSTRAINT "site_settings_nav_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_nav_links_locales" ADD CONSTRAINT "site_settings_nav_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_nav_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_override_id_media_id_fk" FOREIGN KEY ("logo_override_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_image_idx" ON "services" USING btree ("image_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "sectors_image_idx" ON "sectors" USING btree ("image_id");
  CREATE INDEX "sectors_updated_at_idx" ON "sectors" USING btree ("updated_at");
  CREATE INDEX "sectors_created_at_idx" ON "sectors" USING btree ("created_at");
  CREATE UNIQUE INDEX "sectors_locales_locale_parent_id_unique" ON "sectors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "sectors_locales_parent_id_idx" ON "sectors_locales" USING btree ("_parent_id");
  CREATE INDEX "use_cases_image_idx" ON "use_cases" USING btree ("image_id");
  CREATE INDEX "use_cases_updated_at_idx" ON "use_cases" USING btree ("updated_at");
  CREATE INDEX "use_cases_created_at_idx" ON "use_cases" USING btree ("created_at");
  CREATE UNIQUE INDEX "use_cases_locales_locale_parent_id_unique" ON "use_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "use_cases_locales_parent_id_idx" ON "use_cases_locales" USING btree ("_parent_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "faqs_locales_parent_id_idx" ON "faqs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_hero_image_idx" ON "pages" USING btree ("hero_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_wide_sizes_wide_filename_idx" ON "media" USING btree ("sizes_wide_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_sectors_id_idx" ON "payload_locked_documents_rels" USING btree ("sectors_id");
  CREATE INDEX "payload_locked_documents_rels_use_cases_id_idx" ON "payload_locked_documents_rels" USING btree ("use_cases_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "homepage_blocks_hero_highlights_order_idx" ON "homepage_blocks_hero_highlights" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_highlights_parent_id_idx" ON "homepage_blocks_hero_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_highlights_locales_locale_parent_id_uni" ON "homepage_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_highlights_locales_parent_id_idx" ON "homepage_blocks_hero_highlights_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_order_idx" ON "homepage_blocks_hero" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_parent_id_idx" ON "homepage_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_path_idx" ON "homepage_blocks_hero" USING btree ("_path");
  CREATE INDEX "homepage_blocks_hero_image_idx" ON "homepage_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_locales_locale_parent_id_unique" ON "homepage_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_locales_parent_id_idx" ON "homepage_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_problem_items_order_idx" ON "homepage_blocks_problem_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_problem_items_parent_id_idx" ON "homepage_blocks_problem_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_problem_items_locales_locale_parent_id_uniqu" ON "homepage_blocks_problem_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_problem_items_locales_parent_id_idx" ON "homepage_blocks_problem_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_problem_order_idx" ON "homepage_blocks_problem" USING btree ("_order");
  CREATE INDEX "homepage_blocks_problem_parent_id_idx" ON "homepage_blocks_problem" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_problem_path_idx" ON "homepage_blocks_problem" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_problem_locales_locale_parent_id_unique" ON "homepage_blocks_problem_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_problem_locales_parent_id_idx" ON "homepage_blocks_problem_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_services_order_idx" ON "homepage_blocks_services" USING btree ("_order");
  CREATE INDEX "homepage_blocks_services_parent_id_idx" ON "homepage_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_services_path_idx" ON "homepage_blocks_services" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_services_locales_locale_parent_id_unique" ON "homepage_blocks_services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_services_locales_parent_id_idx" ON "homepage_blocks_services_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_live_demo_knowledge_order_idx" ON "homepage_blocks_live_demo_knowledge" USING btree ("_order");
  CREATE INDEX "homepage_blocks_live_demo_knowledge_parent_id_idx" ON "homepage_blocks_live_demo_knowledge" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_live_demo_knowledge_locales_locale_parent_id" ON "homepage_blocks_live_demo_knowledge_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_live_demo_knowledge_locales_parent_id_idx" ON "homepage_blocks_live_demo_knowledge_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_live_demo_order_idx" ON "homepage_blocks_live_demo" USING btree ("_order");
  CREATE INDEX "homepage_blocks_live_demo_parent_id_idx" ON "homepage_blocks_live_demo" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_live_demo_path_idx" ON "homepage_blocks_live_demo" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_live_demo_locales_locale_parent_id_unique" ON "homepage_blocks_live_demo_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_live_demo_locales_parent_id_idx" ON "homepage_blocks_live_demo_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_how_we_work_steps_order_idx" ON "homepage_blocks_how_we_work_steps" USING btree ("_order");
  CREATE INDEX "homepage_blocks_how_we_work_steps_parent_id_idx" ON "homepage_blocks_how_we_work_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_how_we_work_steps_locales_locale_parent_id_u" ON "homepage_blocks_how_we_work_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_how_we_work_steps_locales_parent_id_idx" ON "homepage_blocks_how_we_work_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_how_we_work_order_idx" ON "homepage_blocks_how_we_work" USING btree ("_order");
  CREATE INDEX "homepage_blocks_how_we_work_parent_id_idx" ON "homepage_blocks_how_we_work" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_how_we_work_path_idx" ON "homepage_blocks_how_we_work" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_how_we_work_locales_locale_parent_id_unique" ON "homepage_blocks_how_we_work_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_how_we_work_locales_parent_id_idx" ON "homepage_blocks_how_we_work_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_sectors_order_idx" ON "homepage_blocks_sectors" USING btree ("_order");
  CREATE INDEX "homepage_blocks_sectors_parent_id_idx" ON "homepage_blocks_sectors" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_sectors_path_idx" ON "homepage_blocks_sectors" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_sectors_locales_locale_parent_id_unique" ON "homepage_blocks_sectors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_sectors_locales_parent_id_idx" ON "homepage_blocks_sectors_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_use_cases_order_idx" ON "homepage_blocks_use_cases" USING btree ("_order");
  CREATE INDEX "homepage_blocks_use_cases_parent_id_idx" ON "homepage_blocks_use_cases" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_use_cases_path_idx" ON "homepage_blocks_use_cases" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_use_cases_locales_locale_parent_id_unique" ON "homepage_blocks_use_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_use_cases_locales_parent_id_idx" ON "homepage_blocks_use_cases_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_why_us_points_order_idx" ON "homepage_blocks_why_us_points" USING btree ("_order");
  CREATE INDEX "homepage_blocks_why_us_points_parent_id_idx" ON "homepage_blocks_why_us_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_why_us_points_locales_locale_parent_id_uniqu" ON "homepage_blocks_why_us_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_why_us_points_locales_parent_id_idx" ON "homepage_blocks_why_us_points_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_why_us_order_idx" ON "homepage_blocks_why_us" USING btree ("_order");
  CREATE INDEX "homepage_blocks_why_us_parent_id_idx" ON "homepage_blocks_why_us" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_why_us_path_idx" ON "homepage_blocks_why_us" USING btree ("_path");
  CREATE INDEX "homepage_blocks_why_us_image_idx" ON "homepage_blocks_why_us" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_why_us_locales_locale_parent_id_unique" ON "homepage_blocks_why_us_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_why_us_locales_parent_id_idx" ON "homepage_blocks_why_us_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_trust_points_order_idx" ON "homepage_blocks_trust_points" USING btree ("_order");
  CREATE INDEX "homepage_blocks_trust_points_parent_id_idx" ON "homepage_blocks_trust_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_trust_points_locales_locale_parent_id_unique" ON "homepage_blocks_trust_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_trust_points_locales_parent_id_idx" ON "homepage_blocks_trust_points_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_trust_order_idx" ON "homepage_blocks_trust" USING btree ("_order");
  CREATE INDEX "homepage_blocks_trust_parent_id_idx" ON "homepage_blocks_trust" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_trust_path_idx" ON "homepage_blocks_trust" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_trust_locales_locale_parent_id_unique" ON "homepage_blocks_trust_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_trust_locales_parent_id_idx" ON "homepage_blocks_trust_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_faq_order_idx" ON "homepage_blocks_faq" USING btree ("_order");
  CREATE INDEX "homepage_blocks_faq_parent_id_idx" ON "homepage_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_faq_path_idx" ON "homepage_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_faq_locales_locale_parent_id_unique" ON "homepage_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_faq_locales_parent_id_idx" ON "homepage_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_order_idx" ON "homepage_blocks_cta" USING btree ("_order");
  CREATE INDEX "homepage_blocks_cta_parent_id_idx" ON "homepage_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_path_idx" ON "homepage_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_cta_locales_locale_parent_id_unique" ON "homepage_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_cta_locales_parent_id_idx" ON "homepage_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_contact_order_idx" ON "homepage_blocks_contact" USING btree ("_order");
  CREATE INDEX "homepage_blocks_contact_parent_id_idx" ON "homepage_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_contact_path_idx" ON "homepage_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_contact_locales_locale_parent_id_unique" ON "homepage_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_contact_locales_parent_id_idx" ON "homepage_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_seo_seo_og_image_idx" ON "homepage" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "homepage_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_nav_links_order_idx" ON "site_settings_nav_links" USING btree ("_order");
  CREATE INDEX "site_settings_nav_links_parent_id_idx" ON "site_settings_nav_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_nav_links_locales_locale_parent_id_unique" ON "site_settings_nav_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_nav_links_locales_parent_id_idx" ON "site_settings_nav_links_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_override_idx" ON "site_settings" USING btree ("logo_override_id");
  CREATE INDEX "site_settings_og_image_idx" ON "site_settings" USING btree ("og_image_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "sectors" CASCADE;
  DROP TABLE "sectors_locales" CASCADE;
  DROP TABLE "use_cases" CASCADE;
  DROP TABLE "use_cases_locales" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "homepage_blocks_hero_highlights" CASCADE;
  DROP TABLE "homepage_blocks_hero_highlights_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero" CASCADE;
  DROP TABLE "homepage_blocks_hero_locales" CASCADE;
  DROP TABLE "homepage_blocks_problem_items" CASCADE;
  DROP TABLE "homepage_blocks_problem_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_problem" CASCADE;
  DROP TABLE "homepage_blocks_problem_locales" CASCADE;
  DROP TABLE "homepage_blocks_services" CASCADE;
  DROP TABLE "homepage_blocks_services_locales" CASCADE;
  DROP TABLE "homepage_blocks_live_demo_knowledge" CASCADE;
  DROP TABLE "homepage_blocks_live_demo_knowledge_locales" CASCADE;
  DROP TABLE "homepage_blocks_live_demo" CASCADE;
  DROP TABLE "homepage_blocks_live_demo_locales" CASCADE;
  DROP TABLE "homepage_blocks_how_we_work_steps" CASCADE;
  DROP TABLE "homepage_blocks_how_we_work_steps_locales" CASCADE;
  DROP TABLE "homepage_blocks_how_we_work" CASCADE;
  DROP TABLE "homepage_blocks_how_we_work_locales" CASCADE;
  DROP TABLE "homepage_blocks_sectors" CASCADE;
  DROP TABLE "homepage_blocks_sectors_locales" CASCADE;
  DROP TABLE "homepage_blocks_use_cases" CASCADE;
  DROP TABLE "homepage_blocks_use_cases_locales" CASCADE;
  DROP TABLE "homepage_blocks_why_us_points" CASCADE;
  DROP TABLE "homepage_blocks_why_us_points_locales" CASCADE;
  DROP TABLE "homepage_blocks_why_us" CASCADE;
  DROP TABLE "homepage_blocks_why_us_locales" CASCADE;
  DROP TABLE "homepage_blocks_trust_points" CASCADE;
  DROP TABLE "homepage_blocks_trust_points_locales" CASCADE;
  DROP TABLE "homepage_blocks_trust" CASCADE;
  DROP TABLE "homepage_blocks_trust_locales" CASCADE;
  DROP TABLE "homepage_blocks_faq" CASCADE;
  DROP TABLE "homepage_blocks_faq_locales" CASCADE;
  DROP TABLE "homepage_blocks_cta" CASCADE;
  DROP TABLE "homepage_blocks_cta_locales" CASCADE;
  DROP TABLE "homepage_blocks_contact" CASCADE;
  DROP TABLE "homepage_blocks_contact_locales" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_locales" CASCADE;
  DROP TABLE "site_settings_nav_links" CASCADE;
  DROP TABLE "site_settings_nav_links_locales" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_services_icon";
  DROP TYPE "public"."enum_services_size";
  DROP TYPE "public"."enum_sectors_icon";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_homepage_blocks_problem_items_icon";
  DROP TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon";
  DROP TYPE "public"."enum_homepage_blocks_trust_points_icon";
  DROP TYPE "public"."enum_site_settings_social_links_platform";`)
}
