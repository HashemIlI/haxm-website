import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_hero_visual" AS ENUM('console', 'image', 'logo', 'none');
  CREATE TYPE "public"."enum_pages_blocks_logo_strip_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_problem_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_pages_blocks_problem_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_stats_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_services_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_services_layout" AS ENUM('tabs', 'cards');
  CREATE TYPE "public"."enum_pages_blocks_live_demo_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_pages_blocks_how_we_work_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_sectors_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_sectors_layout" AS ENUM('tiles', 'list');
  CREATE TYPE "public"."enum_pages_blocks_use_cases_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_use_cases_layout" AS ENUM('tabs', 'cards');
  CREATE TYPE "public"."enum_pages_blocks_why_us_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_trust_points_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_pages_blocks_trust_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_style" AS ENUM('cards', 'lines');
  CREATE TYPE "public"."enum_pages_blocks_image_text_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_image_text_image_side" AS ENUM('end', 'start');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_faq_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_cta_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_pages_blocks_contact_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_hero_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_hero_visual" AS ENUM('console', 'image', 'logo', 'none');
  CREATE TYPE "public"."enum_homepage_blocks_logo_strip_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_problem_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_stats_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_services_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_services_layout" AS ENUM('tabs', 'cards');
  CREATE TYPE "public"."enum_homepage_blocks_live_demo_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_how_we_work_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_sectors_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_sectors_layout" AS ENUM('tiles', 'list');
  CREATE TYPE "public"."enum_homepage_blocks_use_cases_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_use_cases_layout" AS ENUM('tabs', 'cards');
  CREATE TYPE "public"."enum_homepage_blocks_why_us_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_trust_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  CREATE TYPE "public"."enum_homepage_blocks_feature_grid_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_feature_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_homepage_blocks_feature_grid_style" AS ENUM('cards', 'lines');
  CREATE TYPE "public"."enum_homepage_blocks_image_text_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_image_text_image_side" AS ENUM('end', 'start');
  CREATE TYPE "public"."enum_homepage_blocks_testimonials_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_rich_text_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_faq_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_cta_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TYPE "public"."enum_homepage_blocks_contact_theme" AS ENUM('auto', 'dark', 'light', 'accent');
  CREATE TABLE "pages_blocks_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_highlights_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_console_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_console_tags_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_console_side_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_console_side_cards_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'top',
  	"theme" "enum_pages_blocks_hero_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"primary_href" varchar,
  	"secondary_href" varchar,
  	"visual" "enum_pages_blocks_hero_visual" DEFAULT 'console',
  	"image_id" integer,
  	"show_animated_logo" boolean,
  	"show_scroll_cue" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"eyebrow" varchar,
  	"headline" varchar NOT NULL,
  	"subheadline" varchar,
  	"primary_label" varchar,
  	"secondary_label" varchar,
  	"console_title" varchar,
  	"console_status" varchar,
  	"console_question" varchar,
  	"console_answer" varchar,
  	"console_source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logo_strip_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer
  );
  
  CREATE TABLE "pages_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'logos',
  	"theme" "enum_pages_blocks_logo_strip_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"scroll" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_strip_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_problem_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_problem_items_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "pages_blocks_problem_items_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_problem" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'problem',
  	"theme" "enum_pages_blocks_problem_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_problem_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_items_locales" (
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'numbers',
  	"theme" "enum_pages_blocks_stats_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'services',
  	"theme" "enum_pages_blocks_services_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"layout" "enum_pages_blocks_services_layout" DEFAULT 'tabs',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_services_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"outcome_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_live_demo_knowledge" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_live_demo_knowledge_locales" (
  	"question" varchar NOT NULL,
  	"keywords" varchar,
  	"answer" varchar NOT NULL,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_live_demo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'demo',
  	"theme" "enum_pages_blocks_live_demo_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_live_demo_locales" (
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
  
  CREATE TABLE "pages_blocks_how_we_work_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_how_we_work_steps_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "pages_blocks_how_we_work_steps_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"duration" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_how_we_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'how-we-work',
  	"theme" "enum_pages_blocks_how_we_work_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_how_we_work_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'sectors',
  	"theme" "enum_pages_blocks_sectors_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"layout" "enum_pages_blocks_sectors_layout" DEFAULT 'tiles',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sectors_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_use_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'use-cases',
  	"theme" "enum_pages_blocks_use_cases_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"layout" "enum_pages_blocks_use_cases_layout" DEFAULT 'tabs',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_use_cases_locales" (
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
  
  CREATE TABLE "pages_blocks_why_us_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_why_us_points_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_why_us" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'why-us',
  	"theme" "enum_pages_blocks_why_us_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_why_us_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"image_caption" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_trust_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_trust_points_icon" DEFAULT 'sparkles'
  );
  
  CREATE TABLE "pages_blocks_trust_points_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'trust',
  	"theme" "enum_pages_blocks_trust_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_trust_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_feature_grid_items_icon" DEFAULT 'sparkles',
  	"image_id" integer,
  	"link_href" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_grid_items_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'features',
  	"theme" "enum_pages_blocks_feature_grid_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"columns" "enum_pages_blocks_feature_grid_columns" DEFAULT '3',
  	"style" "enum_pages_blocks_feature_grid_style" DEFAULT 'cards',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text_bullets_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'story',
  	"theme" "enum_pages_blocks_image_text_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"image_id" integer,
  	"image_side" "enum_pages_blocks_image_text_image_side" DEFAULT 'end',
  	"primary_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"body" jsonb,
  	"primary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer
  );
  
  CREATE TABLE "pages_blocks_testimonials_items_locales" (
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"company" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'clients',
  	"theme" "enum_pages_blocks_testimonials_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'text',
  	"theme" "enum_pages_blocks_rich_text_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'faq',
  	"theme" "enum_pages_blocks_faq_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"limit" numeric DEFAULT 0,
  	"primary_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"primary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'cta',
  	"theme" "enum_pages_blocks_cta_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"primary_href" varchar,
  	"secondary_href" varchar,
  	"show_whats_app" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"primary_label" varchar,
  	"secondary_label" varchar,
  	"whats_app_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'contact',
  	"theme" "enum_pages_blocks_contact_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"info_labels_email" varchar,
  	"info_labels_whatsapp" varchar,
  	"info_labels_location" varchar,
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
  
  CREATE TABLE "homepage_blocks_hero_console_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_console_tags_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_console_side_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_console_side_cards_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_logo_strip_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer
  );
  
  CREATE TABLE "homepage_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'logos',
  	"theme" "enum_homepage_blocks_logo_strip_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"scroll" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_logo_strip_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_stats_items_locales" (
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'numbers',
  	"theme" "enum_homepage_blocks_stats_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_stats_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_homepage_blocks_feature_grid_items_icon" DEFAULT 'sparkles',
  	"image_id" integer,
  	"link_href" varchar
  );
  
  CREATE TABLE "homepage_blocks_feature_grid_items_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'features',
  	"theme" "enum_homepage_blocks_feature_grid_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"columns" "enum_homepage_blocks_feature_grid_columns" DEFAULT '3',
  	"style" "enum_homepage_blocks_feature_grid_style" DEFAULT 'cards',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_feature_grid_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_image_text_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_image_text_bullets_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_image_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'story',
  	"theme" "enum_homepage_blocks_image_text_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"image_id" integer,
  	"image_side" "enum_homepage_blocks_image_text_image_side" DEFAULT 'end',
  	"primary_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_image_text_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"body" jsonb,
  	"primary_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer
  );
  
  CREATE TABLE "homepage_blocks_testimonials_items_locales" (
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"role" varchar,
  	"company" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'clients',
  	"theme" "enum_homepage_blocks_testimonials_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_testimonials_locales" (
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar DEFAULT 'text',
  	"theme" "enum_homepage_blocks_rich_text_theme" DEFAULT 'auto',
  	"hidden" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_rich_text_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_bottom_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_bottom_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "show_animated_logo" DROP DEFAULT;
  ALTER TABLE "pages" ADD COLUMN "hide_title" boolean DEFAULT false;
  ALTER TABLE "pages" ADD COLUMN "seo_og_image_id" integer;
  ALTER TABLE "pages_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "homepage_blocks_hero" ADD COLUMN "theme" "enum_homepage_blocks_hero_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_hero" ADD COLUMN "visual" "enum_homepage_blocks_hero_visual" DEFAULT 'console';
  ALTER TABLE "homepage_blocks_hero" ADD COLUMN "show_scroll_cue" boolean DEFAULT true;
  ALTER TABLE "homepage_blocks_hero_locales" ADD COLUMN "console_title" varchar;
  ALTER TABLE "homepage_blocks_hero_locales" ADD COLUMN "console_status" varchar;
  ALTER TABLE "homepage_blocks_hero_locales" ADD COLUMN "console_question" varchar;
  ALTER TABLE "homepage_blocks_hero_locales" ADD COLUMN "console_answer" varchar;
  ALTER TABLE "homepage_blocks_hero_locales" ADD COLUMN "console_source" varchar;
  ALTER TABLE "homepage_blocks_problem" ADD COLUMN "theme" "enum_homepage_blocks_problem_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_services" ADD COLUMN "theme" "enum_homepage_blocks_services_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_services" ADD COLUMN "layout" "enum_homepage_blocks_services_layout" DEFAULT 'tabs';
  ALTER TABLE "homepage_blocks_services_locales" ADD COLUMN "outcome_label" varchar;
  ALTER TABLE "homepage_blocks_live_demo" ADD COLUMN "theme" "enum_homepage_blocks_live_demo_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_how_we_work_steps_locales" ADD COLUMN "duration" varchar;
  ALTER TABLE "homepage_blocks_how_we_work" ADD COLUMN "theme" "enum_homepage_blocks_how_we_work_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_sectors" ADD COLUMN "theme" "enum_homepage_blocks_sectors_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_sectors" ADD COLUMN "layout" "enum_homepage_blocks_sectors_layout" DEFAULT 'tiles';
  ALTER TABLE "homepage_blocks_use_cases" ADD COLUMN "theme" "enum_homepage_blocks_use_cases_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_use_cases" ADD COLUMN "layout" "enum_homepage_blocks_use_cases_layout" DEFAULT 'tabs';
  ALTER TABLE "homepage_blocks_why_us" ADD COLUMN "theme" "enum_homepage_blocks_why_us_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_why_us_locales" ADD COLUMN "image_caption" varchar;
  ALTER TABLE "homepage_blocks_why_us_locales" ADD COLUMN "quote" varchar;
  ALTER TABLE "homepage_blocks_trust" ADD COLUMN "theme" "enum_homepage_blocks_trust_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_faq" ADD COLUMN "theme" "enum_homepage_blocks_faq_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_faq" ADD COLUMN "primary_href" varchar;
  ALTER TABLE "homepage_blocks_faq_locales" ADD COLUMN "primary_label" varchar;
  ALTER TABLE "homepage_blocks_cta" ADD COLUMN "theme" "enum_homepage_blocks_cta_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_cta" ADD COLUMN "secondary_href" varchar;
  ALTER TABLE "homepage_blocks_cta_locales" ADD COLUMN "secondary_label" varchar;
  ALTER TABLE "homepage_blocks_contact" ADD COLUMN "theme" "enum_homepage_blocks_contact_theme" DEFAULT 'auto';
  ALTER TABLE "homepage_blocks_contact_locales" ADD COLUMN "info_labels_email" varchar;
  ALTER TABLE "homepage_blocks_contact_locales" ADD COLUMN "info_labels_whatsapp" varchar;
  ALTER TABLE "homepage_blocks_contact_locales" ADD COLUMN "info_labels_location" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_enabled" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "show_pages_in_footer" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "content_version" numeric DEFAULT 0;
  ALTER TABLE "site_settings_locales" ADD COLUMN "announcement_text" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "announcement_link_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "pages_column_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "contact_column_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_site_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_menu" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_close" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_skip" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_main_nav" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_footer_nav" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_whatsapp" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_switch_language" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_send" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_sending" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_typing" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_source" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_chat_input" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_chat_log" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_back_home" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_not_found" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_required" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_invalid_email" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_name" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_company" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_email" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_phone" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_service" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_message" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_success" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_error" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_form_too_many" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_problem" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_solution" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_result" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_empty_homepage" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_placeholder_badge" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_scroll_cue" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_learn_more" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_email_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_whatsapp_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_location_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_contact_column" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_pages_column" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_built_on" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_outcome" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_step" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_sources" varchar;
  ALTER TABLE "pages_blocks_hero_highlights" ADD CONSTRAINT "pages_blocks_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_highlights_locales" ADD CONSTRAINT "pages_blocks_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_console_tags" ADD CONSTRAINT "pages_blocks_hero_console_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_console_tags_locales" ADD CONSTRAINT "pages_blocks_hero_console_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_console_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_console_side_cards" ADD CONSTRAINT "pages_blocks_hero_console_side_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_console_side_cards_locales" ADD CONSTRAINT "pages_blocks_hero_console_side_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_console_side_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip_items" ADD CONSTRAINT "pages_blocks_logo_strip_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip_items" ADD CONSTRAINT "pages_blocks_logo_strip_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip" ADD CONSTRAINT "pages_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip_locales" ADD CONSTRAINT "pages_blocks_logo_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_problem_items" ADD CONSTRAINT "pages_blocks_problem_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_problem"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_problem_items_locales" ADD CONSTRAINT "pages_blocks_problem_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_problem_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_problem" ADD CONSTRAINT "pages_blocks_problem_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_problem_locales" ADD CONSTRAINT "pages_blocks_problem_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_problem"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items_locales" ADD CONSTRAINT "pages_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_locales" ADD CONSTRAINT "pages_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_locales" ADD CONSTRAINT "pages_blocks_services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_live_demo_knowledge" ADD CONSTRAINT "pages_blocks_live_demo_knowledge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_live_demo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_live_demo_knowledge_locales" ADD CONSTRAINT "pages_blocks_live_demo_knowledge_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_live_demo_knowledge"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_live_demo" ADD CONSTRAINT "pages_blocks_live_demo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_live_demo_locales" ADD CONSTRAINT "pages_blocks_live_demo_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_live_demo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_we_work_steps" ADD CONSTRAINT "pages_blocks_how_we_work_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_we_work_steps_locales" ADD CONSTRAINT "pages_blocks_how_we_work_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_we_work_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_we_work" ADD CONSTRAINT "pages_blocks_how_we_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_we_work_locales" ADD CONSTRAINT "pages_blocks_how_we_work_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_we_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sectors" ADD CONSTRAINT "pages_blocks_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sectors_locales" ADD CONSTRAINT "pages_blocks_sectors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sectors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_use_cases" ADD CONSTRAINT "pages_blocks_use_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_use_cases_locales" ADD CONSTRAINT "pages_blocks_use_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_use_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_why_us_points" ADD CONSTRAINT "pages_blocks_why_us_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_why_us"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_why_us_points_locales" ADD CONSTRAINT "pages_blocks_why_us_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_why_us_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_why_us" ADD CONSTRAINT "pages_blocks_why_us_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_why_us" ADD CONSTRAINT "pages_blocks_why_us_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_why_us_locales" ADD CONSTRAINT "pages_blocks_why_us_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_why_us"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_points" ADD CONSTRAINT "pages_blocks_trust_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_points_locales" ADD CONSTRAINT "pages_blocks_trust_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust" ADD CONSTRAINT "pages_blocks_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_trust_locales" ADD CONSTRAINT "pages_blocks_trust_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items" ADD CONSTRAINT "pages_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items" ADD CONSTRAINT "pages_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items_locales" ADD CONSTRAINT "pages_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid" ADD CONSTRAINT "pages_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_locales" ADD CONSTRAINT "pages_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_bullets" ADD CONSTRAINT "pages_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_bullets_locales" ADD CONSTRAINT "pages_blocks_image_text_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text" ADD CONSTRAINT "pages_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text" ADD CONSTRAINT "pages_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_text_locales" ADD CONSTRAINT "pages_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_items" ADD CONSTRAINT "pages_blocks_testimonials_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_items" ADD CONSTRAINT "pages_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_items_locales" ADD CONSTRAINT "pages_blocks_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_locales" ADD CONSTRAINT "pages_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_locales" ADD CONSTRAINT "pages_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact" ADD CONSTRAINT "pages_blocks_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_locales" ADD CONSTRAINT "pages_blocks_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_console_tags" ADD CONSTRAINT "homepage_blocks_hero_console_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_console_tags_locales" ADD CONSTRAINT "homepage_blocks_hero_console_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_console_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_console_side_cards" ADD CONSTRAINT "homepage_blocks_hero_console_side_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_console_side_cards_locales" ADD CONSTRAINT "homepage_blocks_hero_console_side_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_console_side_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_logo_strip_items" ADD CONSTRAINT "homepage_blocks_logo_strip_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_logo_strip_items" ADD CONSTRAINT "homepage_blocks_logo_strip_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_logo_strip" ADD CONSTRAINT "homepage_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_logo_strip_locales" ADD CONSTRAINT "homepage_blocks_logo_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_stats_items" ADD CONSTRAINT "homepage_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_stats_items_locales" ADD CONSTRAINT "homepage_blocks_stats_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_stats_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_stats" ADD CONSTRAINT "homepage_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_stats_locales" ADD CONSTRAINT "homepage_blocks_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_feature_grid_items" ADD CONSTRAINT "homepage_blocks_feature_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_feature_grid_items" ADD CONSTRAINT "homepage_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_feature_grid_items_locales" ADD CONSTRAINT "homepage_blocks_feature_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_feature_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_feature_grid" ADD CONSTRAINT "homepage_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_feature_grid_locales" ADD CONSTRAINT "homepage_blocks_feature_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_text_bullets" ADD CONSTRAINT "homepage_blocks_image_text_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_text_bullets_locales" ADD CONSTRAINT "homepage_blocks_image_text_bullets_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_image_text_bullets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_text" ADD CONSTRAINT "homepage_blocks_image_text_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_text" ADD CONSTRAINT "homepage_blocks_image_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_image_text_locales" ADD CONSTRAINT "homepage_blocks_image_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_image_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials_items" ADD CONSTRAINT "homepage_blocks_testimonials_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials_items" ADD CONSTRAINT "homepage_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials_items_locales" ADD CONSTRAINT "homepage_blocks_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials" ADD CONSTRAINT "homepage_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_testimonials_locales" ADD CONSTRAINT "homepage_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_rich_text" ADD CONSTRAINT "homepage_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_rich_text_locales" ADD CONSTRAINT "homepage_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns_links" ADD CONSTRAINT "site_settings_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns_links_locales" ADD CONSTRAINT "site_settings_footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns" ADD CONSTRAINT "site_settings_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_footer_columns_locales" ADD CONSTRAINT "site_settings_footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_bottom_links" ADD CONSTRAINT "site_settings_bottom_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_bottom_links_locales" ADD CONSTRAINT "site_settings_bottom_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_bottom_links"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_highlights_order_idx" ON "pages_blocks_hero_highlights" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_highlights_parent_id_idx" ON "pages_blocks_hero_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_highlights_locales_locale_parent_id_unique" ON "pages_blocks_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_highlights_locales_parent_id_idx" ON "pages_blocks_hero_highlights_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_console_tags_order_idx" ON "pages_blocks_hero_console_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_console_tags_parent_id_idx" ON "pages_blocks_hero_console_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_console_tags_locales_locale_parent_id_uniq" ON "pages_blocks_hero_console_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_console_tags_locales_parent_id_idx" ON "pages_blocks_hero_console_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_console_side_cards_order_idx" ON "pages_blocks_hero_console_side_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_console_side_cards_parent_id_idx" ON "pages_blocks_hero_console_side_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_console_side_cards_locales_locale_parent_i" ON "pages_blocks_hero_console_side_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_console_side_cards_locales_parent_id_idx" ON "pages_blocks_hero_console_side_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_image_idx" ON "pages_blocks_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_locales_parent_id_idx" ON "pages_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_items_order_idx" ON "pages_blocks_logo_strip_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_strip_items_parent_id_idx" ON "pages_blocks_logo_strip_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_items_logo_idx" ON "pages_blocks_logo_strip_items" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_logo_strip_order_idx" ON "pages_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_strip_parent_id_idx" ON "pages_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_path_idx" ON "pages_blocks_logo_strip" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_logo_strip_locales_locale_parent_id_unique" ON "pages_blocks_logo_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_locales_parent_id_idx" ON "pages_blocks_logo_strip_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_problem_items_order_idx" ON "pages_blocks_problem_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_problem_items_parent_id_idx" ON "pages_blocks_problem_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_problem_items_locales_locale_parent_id_unique" ON "pages_blocks_problem_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_problem_items_locales_parent_id_idx" ON "pages_blocks_problem_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_problem_order_idx" ON "pages_blocks_problem" USING btree ("_order");
  CREATE INDEX "pages_blocks_problem_parent_id_idx" ON "pages_blocks_problem" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_problem_path_idx" ON "pages_blocks_problem" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_problem_locales_locale_parent_id_unique" ON "pages_blocks_problem_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_problem_locales_parent_id_idx" ON "pages_blocks_problem_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_items_locales_locale_parent_id_unique" ON "pages_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_items_locales_parent_id_idx" ON "pages_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_stats_locales_locale_parent_id_unique" ON "pages_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_locales_parent_id_idx" ON "pages_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_order_idx" ON "pages_blocks_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_parent_id_idx" ON "pages_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_path_idx" ON "pages_blocks_services" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_services_locales_locale_parent_id_unique" ON "pages_blocks_services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_services_locales_parent_id_idx" ON "pages_blocks_services_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_live_demo_knowledge_order_idx" ON "pages_blocks_live_demo_knowledge" USING btree ("_order");
  CREATE INDEX "pages_blocks_live_demo_knowledge_parent_id_idx" ON "pages_blocks_live_demo_knowledge" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_live_demo_knowledge_locales_locale_parent_id_un" ON "pages_blocks_live_demo_knowledge_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_live_demo_knowledge_locales_parent_id_idx" ON "pages_blocks_live_demo_knowledge_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_live_demo_order_idx" ON "pages_blocks_live_demo" USING btree ("_order");
  CREATE INDEX "pages_blocks_live_demo_parent_id_idx" ON "pages_blocks_live_demo" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_live_demo_path_idx" ON "pages_blocks_live_demo" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_live_demo_locales_locale_parent_id_unique" ON "pages_blocks_live_demo_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_live_demo_locales_parent_id_idx" ON "pages_blocks_live_demo_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_we_work_steps_order_idx" ON "pages_blocks_how_we_work_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_how_we_work_steps_parent_id_idx" ON "pages_blocks_how_we_work_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_how_we_work_steps_locales_locale_parent_id_uniq" ON "pages_blocks_how_we_work_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_how_we_work_steps_locales_parent_id_idx" ON "pages_blocks_how_we_work_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_we_work_order_idx" ON "pages_blocks_how_we_work" USING btree ("_order");
  CREATE INDEX "pages_blocks_how_we_work_parent_id_idx" ON "pages_blocks_how_we_work" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_we_work_path_idx" ON "pages_blocks_how_we_work" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_how_we_work_locales_locale_parent_id_unique" ON "pages_blocks_how_we_work_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_how_we_work_locales_parent_id_idx" ON "pages_blocks_how_we_work_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sectors_order_idx" ON "pages_blocks_sectors" USING btree ("_order");
  CREATE INDEX "pages_blocks_sectors_parent_id_idx" ON "pages_blocks_sectors" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sectors_path_idx" ON "pages_blocks_sectors" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sectors_locales_locale_parent_id_unique" ON "pages_blocks_sectors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sectors_locales_parent_id_idx" ON "pages_blocks_sectors_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_use_cases_order_idx" ON "pages_blocks_use_cases" USING btree ("_order");
  CREATE INDEX "pages_blocks_use_cases_parent_id_idx" ON "pages_blocks_use_cases" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_use_cases_path_idx" ON "pages_blocks_use_cases" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_use_cases_locales_locale_parent_id_unique" ON "pages_blocks_use_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_use_cases_locales_parent_id_idx" ON "pages_blocks_use_cases_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_us_points_order_idx" ON "pages_blocks_why_us_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_us_points_parent_id_idx" ON "pages_blocks_why_us_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_why_us_points_locales_locale_parent_id_unique" ON "pages_blocks_why_us_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_us_points_locales_parent_id_idx" ON "pages_blocks_why_us_points_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_us_order_idx" ON "pages_blocks_why_us" USING btree ("_order");
  CREATE INDEX "pages_blocks_why_us_parent_id_idx" ON "pages_blocks_why_us" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_why_us_path_idx" ON "pages_blocks_why_us" USING btree ("_path");
  CREATE INDEX "pages_blocks_why_us_image_idx" ON "pages_blocks_why_us" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_why_us_locales_locale_parent_id_unique" ON "pages_blocks_why_us_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_why_us_locales_parent_id_idx" ON "pages_blocks_why_us_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_points_order_idx" ON "pages_blocks_trust_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_points_parent_id_idx" ON "pages_blocks_trust_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_trust_points_locales_locale_parent_id_unique" ON "pages_blocks_trust_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_trust_points_locales_parent_id_idx" ON "pages_blocks_trust_points_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_order_idx" ON "pages_blocks_trust" USING btree ("_order");
  CREATE INDEX "pages_blocks_trust_parent_id_idx" ON "pages_blocks_trust" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_trust_path_idx" ON "pages_blocks_trust" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_trust_locales_locale_parent_id_unique" ON "pages_blocks_trust_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_trust_locales_parent_id_idx" ON "pages_blocks_trust_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_items_order_idx" ON "pages_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_grid_items_parent_id_idx" ON "pages_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_items_image_idx" ON "pages_blocks_feature_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_grid_items_locales_locale_parent_id_uni" ON "pages_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_items_locales_parent_id_idx" ON "pages_blocks_feature_grid_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_order_idx" ON "pages_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_grid_parent_id_idx" ON "pages_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_path_idx" ON "pages_blocks_feature_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_feature_grid_locales_locale_parent_id_unique" ON "pages_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_locales_parent_id_idx" ON "pages_blocks_feature_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_bullets_order_idx" ON "pages_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_text_bullets_parent_id_idx" ON "pages_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_image_text_bullets_locales_locale_parent_id_uni" ON "pages_blocks_image_text_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_image_text_bullets_locales_parent_id_idx" ON "pages_blocks_image_text_bullets_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_order_idx" ON "pages_blocks_image_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_text_parent_id_idx" ON "pages_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_text_path_idx" ON "pages_blocks_image_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_text_image_idx" ON "pages_blocks_image_text" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_image_text_locales_locale_parent_id_unique" ON "pages_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_image_text_locales_parent_id_idx" ON "pages_blocks_image_text_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_items_order_idx" ON "pages_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_items_parent_id_idx" ON "pages_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_items_photo_idx" ON "pages_blocks_testimonials_items" USING btree ("photo_id");
  CREATE UNIQUE INDEX "pages_blocks_testimonials_items_locales_locale_parent_id_uni" ON "pages_blocks_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_testimonials_items_locales_parent_id_idx" ON "pages_blocks_testimonials_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_testimonials_locales_locale_parent_id_unique" ON "pages_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_testimonials_locales_parent_id_idx" ON "pages_blocks_testimonials_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_locales_parent_id_idx" ON "pages_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_locale_parent_id_unique" ON "pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_locales_parent_id_idx" ON "pages_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_cta_locales_locale_parent_id_unique" ON "pages_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_locales_parent_id_idx" ON "pages_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_order_idx" ON "pages_blocks_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_parent_id_idx" ON "pages_blocks_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_path_idx" ON "pages_blocks_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contact_locales_locale_parent_id_unique" ON "pages_blocks_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contact_locales_parent_id_idx" ON "pages_blocks_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_console_tags_order_idx" ON "homepage_blocks_hero_console_tags" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_console_tags_parent_id_idx" ON "homepage_blocks_hero_console_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_console_tags_locales_locale_parent_id_u" ON "homepage_blocks_hero_console_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_console_tags_locales_parent_id_idx" ON "homepage_blocks_hero_console_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_console_side_cards_order_idx" ON "homepage_blocks_hero_console_side_cards" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_console_side_cards_parent_id_idx" ON "homepage_blocks_hero_console_side_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_console_side_cards_locales_locale_paren" ON "homepage_blocks_hero_console_side_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_console_side_cards_locales_parent_i_idx" ON "homepage_blocks_hero_console_side_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_logo_strip_items_order_idx" ON "homepage_blocks_logo_strip_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_logo_strip_items_parent_id_idx" ON "homepage_blocks_logo_strip_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_logo_strip_items_logo_idx" ON "homepage_blocks_logo_strip_items" USING btree ("logo_id");
  CREATE INDEX "homepage_blocks_logo_strip_order_idx" ON "homepage_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "homepage_blocks_logo_strip_parent_id_idx" ON "homepage_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_logo_strip_path_idx" ON "homepage_blocks_logo_strip" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_logo_strip_locales_locale_parent_id_unique" ON "homepage_blocks_logo_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_logo_strip_locales_parent_id_idx" ON "homepage_blocks_logo_strip_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_stats_items_order_idx" ON "homepage_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_stats_items_parent_id_idx" ON "homepage_blocks_stats_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_stats_items_locales_locale_parent_id_unique" ON "homepage_blocks_stats_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_stats_items_locales_parent_id_idx" ON "homepage_blocks_stats_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_stats_order_idx" ON "homepage_blocks_stats" USING btree ("_order");
  CREATE INDEX "homepage_blocks_stats_parent_id_idx" ON "homepage_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_stats_path_idx" ON "homepage_blocks_stats" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_stats_locales_locale_parent_id_unique" ON "homepage_blocks_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_stats_locales_parent_id_idx" ON "homepage_blocks_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_items_order_idx" ON "homepage_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_feature_grid_items_parent_id_idx" ON "homepage_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_items_image_idx" ON "homepage_blocks_feature_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_feature_grid_items_locales_locale_parent_id_" ON "homepage_blocks_feature_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_items_locales_parent_id_idx" ON "homepage_blocks_feature_grid_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_order_idx" ON "homepage_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "homepage_blocks_feature_grid_parent_id_idx" ON "homepage_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_path_idx" ON "homepage_blocks_feature_grid" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_feature_grid_locales_locale_parent_id_unique" ON "homepage_blocks_feature_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_feature_grid_locales_parent_id_idx" ON "homepage_blocks_feature_grid_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_image_text_bullets_order_idx" ON "homepage_blocks_image_text_bullets" USING btree ("_order");
  CREATE INDEX "homepage_blocks_image_text_bullets_parent_id_idx" ON "homepage_blocks_image_text_bullets" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_image_text_bullets_locales_locale_parent_id_" ON "homepage_blocks_image_text_bullets_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_image_text_bullets_locales_parent_id_idx" ON "homepage_blocks_image_text_bullets_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_image_text_order_idx" ON "homepage_blocks_image_text" USING btree ("_order");
  CREATE INDEX "homepage_blocks_image_text_parent_id_idx" ON "homepage_blocks_image_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_image_text_path_idx" ON "homepage_blocks_image_text" USING btree ("_path");
  CREATE INDEX "homepage_blocks_image_text_image_idx" ON "homepage_blocks_image_text" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_image_text_locales_locale_parent_id_unique" ON "homepage_blocks_image_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_image_text_locales_parent_id_idx" ON "homepage_blocks_image_text_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_items_order_idx" ON "homepage_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_testimonials_items_parent_id_idx" ON "homepage_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_items_photo_idx" ON "homepage_blocks_testimonials_items" USING btree ("photo_id");
  CREATE UNIQUE INDEX "homepage_blocks_testimonials_items_locales_locale_parent_id_" ON "homepage_blocks_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_items_locales_parent_id_idx" ON "homepage_blocks_testimonials_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_order_idx" ON "homepage_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "homepage_blocks_testimonials_parent_id_idx" ON "homepage_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_path_idx" ON "homepage_blocks_testimonials" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_testimonials_locales_locale_parent_id_unique" ON "homepage_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_testimonials_locales_parent_id_idx" ON "homepage_blocks_testimonials_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_order_idx" ON "homepage_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "homepage_blocks_rich_text_parent_id_idx" ON "homepage_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_path_idx" ON "homepage_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_rich_text_locales_locale_parent_id_unique" ON "homepage_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_locales_parent_id_idx" ON "homepage_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_footer_columns_links_order_idx" ON "site_settings_footer_columns_links" USING btree ("_order");
  CREATE INDEX "site_settings_footer_columns_links_parent_id_idx" ON "site_settings_footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_columns_links_locales_locale_parent_id_" ON "site_settings_footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_columns_links_locales_parent_id_idx" ON "site_settings_footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_footer_columns_order_idx" ON "site_settings_footer_columns" USING btree ("_order");
  CREATE INDEX "site_settings_footer_columns_parent_id_idx" ON "site_settings_footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_footer_columns_locales_locale_parent_id_unique" ON "site_settings_footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_footer_columns_locales_parent_id_idx" ON "site_settings_footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_bottom_links_order_idx" ON "site_settings_bottom_links" USING btree ("_order");
  CREATE INDEX "site_settings_bottom_links_parent_id_idx" ON "site_settings_bottom_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_bottom_links_locales_locale_parent_id_unique" ON "site_settings_bottom_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_bottom_links_locales_parent_id_idx" ON "site_settings_bottom_links_locales" USING btree ("_parent_id");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_seo_seo_og_image_idx" ON "pages" USING btree ("seo_og_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_highlights_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_console_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_console_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_console_side_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_console_side_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_strip_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_strip_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_problem_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_problem_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_problem" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_problem_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_stats_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_live_demo_knowledge" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_live_demo_knowledge_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_live_demo" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_live_demo_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_we_work_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_we_work_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_we_work" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_how_we_work_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sectors_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_use_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_use_cases_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_why_us_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_why_us_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_why_us" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_why_us_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_trust_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_trust_points_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_trust_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_feature_grid_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_feature_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_text_bullets_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_testimonials_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_testimonials_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_console_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_console_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_console_side_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_console_side_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_logo_strip_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_logo_strip_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_stats_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_stats_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_feature_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_feature_grid_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_feature_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_feature_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_image_text_bullets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_image_text_bullets_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_image_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_image_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_testimonials_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_testimonials_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_testimonials_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_rich_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_bottom_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_bottom_links_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_highlights" CASCADE;
  DROP TABLE "pages_blocks_hero_highlights_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_console_tags" CASCADE;
  DROP TABLE "pages_blocks_hero_console_tags_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_console_side_cards" CASCADE;
  DROP TABLE "pages_blocks_hero_console_side_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_logo_strip_items" CASCADE;
  DROP TABLE "pages_blocks_logo_strip" CASCADE;
  DROP TABLE "pages_blocks_logo_strip_locales" CASCADE;
  DROP TABLE "pages_blocks_problem_items" CASCADE;
  DROP TABLE "pages_blocks_problem_items_locales" CASCADE;
  DROP TABLE "pages_blocks_problem" CASCADE;
  DROP TABLE "pages_blocks_problem_locales" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats_items_locales" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_services" CASCADE;
  DROP TABLE "pages_blocks_services_locales" CASCADE;
  DROP TABLE "pages_blocks_live_demo_knowledge" CASCADE;
  DROP TABLE "pages_blocks_live_demo_knowledge_locales" CASCADE;
  DROP TABLE "pages_blocks_live_demo" CASCADE;
  DROP TABLE "pages_blocks_live_demo_locales" CASCADE;
  DROP TABLE "pages_blocks_how_we_work_steps" CASCADE;
  DROP TABLE "pages_blocks_how_we_work_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_how_we_work" CASCADE;
  DROP TABLE "pages_blocks_how_we_work_locales" CASCADE;
  DROP TABLE "pages_blocks_sectors" CASCADE;
  DROP TABLE "pages_blocks_sectors_locales" CASCADE;
  DROP TABLE "pages_blocks_use_cases" CASCADE;
  DROP TABLE "pages_blocks_use_cases_locales" CASCADE;
  DROP TABLE "pages_blocks_why_us_points" CASCADE;
  DROP TABLE "pages_blocks_why_us_points_locales" CASCADE;
  DROP TABLE "pages_blocks_why_us" CASCADE;
  DROP TABLE "pages_blocks_why_us_locales" CASCADE;
  DROP TABLE "pages_blocks_trust_points" CASCADE;
  DROP TABLE "pages_blocks_trust_points_locales" CASCADE;
  DROP TABLE "pages_blocks_trust" CASCADE;
  DROP TABLE "pages_blocks_trust_locales" CASCADE;
  DROP TABLE "pages_blocks_feature_grid_items" CASCADE;
  DROP TABLE "pages_blocks_feature_grid_items_locales" CASCADE;
  DROP TABLE "pages_blocks_feature_grid" CASCADE;
  DROP TABLE "pages_blocks_feature_grid_locales" CASCADE;
  DROP TABLE "pages_blocks_image_text_bullets" CASCADE;
  DROP TABLE "pages_blocks_image_text_bullets_locales" CASCADE;
  DROP TABLE "pages_blocks_image_text" CASCADE;
  DROP TABLE "pages_blocks_image_text_locales" CASCADE;
  DROP TABLE "pages_blocks_testimonials_items" CASCADE;
  DROP TABLE "pages_blocks_testimonials_items_locales" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_testimonials_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_rich_text_locales" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_cta_locales" CASCADE;
  DROP TABLE "pages_blocks_contact" CASCADE;
  DROP TABLE "pages_blocks_contact_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero_console_tags" CASCADE;
  DROP TABLE "homepage_blocks_hero_console_tags_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero_console_side_cards" CASCADE;
  DROP TABLE "homepage_blocks_hero_console_side_cards_locales" CASCADE;
  DROP TABLE "homepage_blocks_logo_strip_items" CASCADE;
  DROP TABLE "homepage_blocks_logo_strip" CASCADE;
  DROP TABLE "homepage_blocks_logo_strip_locales" CASCADE;
  DROP TABLE "homepage_blocks_stats_items" CASCADE;
  DROP TABLE "homepage_blocks_stats_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_stats" CASCADE;
  DROP TABLE "homepage_blocks_stats_locales" CASCADE;
  DROP TABLE "homepage_blocks_feature_grid_items" CASCADE;
  DROP TABLE "homepage_blocks_feature_grid_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_feature_grid" CASCADE;
  DROP TABLE "homepage_blocks_feature_grid_locales" CASCADE;
  DROP TABLE "homepage_blocks_image_text_bullets" CASCADE;
  DROP TABLE "homepage_blocks_image_text_bullets_locales" CASCADE;
  DROP TABLE "homepage_blocks_image_text" CASCADE;
  DROP TABLE "homepage_blocks_image_text_locales" CASCADE;
  DROP TABLE "homepage_blocks_testimonials_items" CASCADE;
  DROP TABLE "homepage_blocks_testimonials_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_testimonials" CASCADE;
  DROP TABLE "homepage_blocks_testimonials_locales" CASCADE;
  DROP TABLE "homepage_blocks_rich_text" CASCADE;
  DROP TABLE "homepage_blocks_rich_text_locales" CASCADE;
  DROP TABLE "site_settings_footer_columns_links" CASCADE;
  DROP TABLE "site_settings_footer_columns_links_locales" CASCADE;
  DROP TABLE "site_settings_footer_columns" CASCADE;
  DROP TABLE "site_settings_footer_columns_locales" CASCADE;
  DROP TABLE "site_settings_bottom_links" CASCADE;
  DROP TABLE "site_settings_bottom_links_locales" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT "pages_seo_og_image_id_media_id_fk";
  
  DROP INDEX "pages_seo_seo_og_image_idx";
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "show_animated_logo" SET DEFAULT true;
  ALTER TABLE "pages" DROP COLUMN "hide_title";
  ALTER TABLE "pages" DROP COLUMN "seo_og_image_id";
  ALTER TABLE "pages_locales" DROP COLUMN "intro";
  ALTER TABLE "homepage_blocks_hero" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_hero" DROP COLUMN "visual";
  ALTER TABLE "homepage_blocks_hero" DROP COLUMN "show_scroll_cue";
  ALTER TABLE "homepage_blocks_hero_locales" DROP COLUMN "console_title";
  ALTER TABLE "homepage_blocks_hero_locales" DROP COLUMN "console_status";
  ALTER TABLE "homepage_blocks_hero_locales" DROP COLUMN "console_question";
  ALTER TABLE "homepage_blocks_hero_locales" DROP COLUMN "console_answer";
  ALTER TABLE "homepage_blocks_hero_locales" DROP COLUMN "console_source";
  ALTER TABLE "homepage_blocks_problem" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_services" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_services" DROP COLUMN "layout";
  ALTER TABLE "homepage_blocks_services_locales" DROP COLUMN "outcome_label";
  ALTER TABLE "homepage_blocks_live_demo" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_how_we_work_steps_locales" DROP COLUMN "duration";
  ALTER TABLE "homepage_blocks_how_we_work" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_sectors" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_sectors" DROP COLUMN "layout";
  ALTER TABLE "homepage_blocks_use_cases" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_use_cases" DROP COLUMN "layout";
  ALTER TABLE "homepage_blocks_why_us" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_why_us_locales" DROP COLUMN "image_caption";
  ALTER TABLE "homepage_blocks_why_us_locales" DROP COLUMN "quote";
  ALTER TABLE "homepage_blocks_trust" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_faq" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_faq" DROP COLUMN "primary_href";
  ALTER TABLE "homepage_blocks_faq_locales" DROP COLUMN "primary_label";
  ALTER TABLE "homepage_blocks_cta" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_cta" DROP COLUMN "secondary_href";
  ALTER TABLE "homepage_blocks_cta_locales" DROP COLUMN "secondary_label";
  ALTER TABLE "homepage_blocks_contact" DROP COLUMN "theme";
  ALTER TABLE "homepage_blocks_contact_locales" DROP COLUMN "info_labels_email";
  ALTER TABLE "homepage_blocks_contact_locales" DROP COLUMN "info_labels_whatsapp";
  ALTER TABLE "homepage_blocks_contact_locales" DROP COLUMN "info_labels_location";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_enabled";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_href";
  ALTER TABLE "site_settings" DROP COLUMN "show_pages_in_footer";
  ALTER TABLE "site_settings" DROP COLUMN "content_version";
  ALTER TABLE "site_settings_locales" DROP COLUMN "announcement_text";
  ALTER TABLE "site_settings_locales" DROP COLUMN "announcement_link_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "pages_column_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "contact_column_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_site_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_menu";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_close";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_skip";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_main_nav";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_footer_nav";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_whatsapp";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_switch_language";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_send";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_sending";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_typing";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_source";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_chat_input";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_chat_log";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_back_home";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_not_found";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_required";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_invalid_email";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_name";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_company";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_email";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_phone";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_service";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_message";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_success";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_error";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_form_too_many";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_problem";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_solution";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_result";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_empty_homepage";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_placeholder_badge";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_scroll_cue";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_learn_more";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_email_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_whatsapp_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_location_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_contact_column";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_pages_column";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_built_on";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_outcome";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_step";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_sources";
  DROP TYPE "public"."enum_pages_blocks_hero_theme";
  DROP TYPE "public"."enum_pages_blocks_hero_visual";
  DROP TYPE "public"."enum_pages_blocks_logo_strip_theme";
  DROP TYPE "public"."enum_pages_blocks_problem_items_icon";
  DROP TYPE "public"."enum_pages_blocks_problem_theme";
  DROP TYPE "public"."enum_pages_blocks_stats_theme";
  DROP TYPE "public"."enum_pages_blocks_services_theme";
  DROP TYPE "public"."enum_pages_blocks_services_layout";
  DROP TYPE "public"."enum_pages_blocks_live_demo_theme";
  DROP TYPE "public"."enum_pages_blocks_how_we_work_steps_icon";
  DROP TYPE "public"."enum_pages_blocks_how_we_work_theme";
  DROP TYPE "public"."enum_pages_blocks_sectors_theme";
  DROP TYPE "public"."enum_pages_blocks_sectors_layout";
  DROP TYPE "public"."enum_pages_blocks_use_cases_theme";
  DROP TYPE "public"."enum_pages_blocks_use_cases_layout";
  DROP TYPE "public"."enum_pages_blocks_why_us_theme";
  DROP TYPE "public"."enum_pages_blocks_trust_points_icon";
  DROP TYPE "public"."enum_pages_blocks_trust_theme";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_items_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_theme";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_style";
  DROP TYPE "public"."enum_pages_blocks_image_text_theme";
  DROP TYPE "public"."enum_pages_blocks_image_text_image_side";
  DROP TYPE "public"."enum_pages_blocks_testimonials_theme";
  DROP TYPE "public"."enum_pages_blocks_rich_text_theme";
  DROP TYPE "public"."enum_pages_blocks_faq_theme";
  DROP TYPE "public"."enum_pages_blocks_cta_theme";
  DROP TYPE "public"."enum_pages_blocks_contact_theme";
  DROP TYPE "public"."enum_homepage_blocks_hero_theme";
  DROP TYPE "public"."enum_homepage_blocks_hero_visual";
  DROP TYPE "public"."enum_homepage_blocks_logo_strip_theme";
  DROP TYPE "public"."enum_homepage_blocks_problem_theme";
  DROP TYPE "public"."enum_homepage_blocks_stats_theme";
  DROP TYPE "public"."enum_homepage_blocks_services_theme";
  DROP TYPE "public"."enum_homepage_blocks_services_layout";
  DROP TYPE "public"."enum_homepage_blocks_live_demo_theme";
  DROP TYPE "public"."enum_homepage_blocks_how_we_work_theme";
  DROP TYPE "public"."enum_homepage_blocks_sectors_theme";
  DROP TYPE "public"."enum_homepage_blocks_sectors_layout";
  DROP TYPE "public"."enum_homepage_blocks_use_cases_theme";
  DROP TYPE "public"."enum_homepage_blocks_use_cases_layout";
  DROP TYPE "public"."enum_homepage_blocks_why_us_theme";
  DROP TYPE "public"."enum_homepage_blocks_trust_theme";
  DROP TYPE "public"."enum_homepage_blocks_feature_grid_items_icon";
  DROP TYPE "public"."enum_homepage_blocks_feature_grid_theme";
  DROP TYPE "public"."enum_homepage_blocks_feature_grid_columns";
  DROP TYPE "public"."enum_homepage_blocks_feature_grid_style";
  DROP TYPE "public"."enum_homepage_blocks_image_text_theme";
  DROP TYPE "public"."enum_homepage_blocks_image_text_image_side";
  DROP TYPE "public"."enum_homepage_blocks_testimonials_theme";
  DROP TYPE "public"."enum_homepage_blocks_rich_text_theme";
  DROP TYPE "public"."enum_homepage_blocks_faq_theme";
  DROP TYPE "public"."enum_homepage_blocks_cta_theme";
  DROP TYPE "public"."enum_homepage_blocks_contact_theme";`)
}
