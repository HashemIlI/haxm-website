import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Service pages (December 2026).
 *
 * Edited by hand after `migrate:create`: Payload runs each migration in one transaction, and
 * Postgres refuses to use an enum value added with ALTER TYPE ... ADD VALUE before that
 * transaction commits ("unsafe use of new value"). The two choices that get a new default
 * (hero "orbit", services "grid") therefore recreate their enum types instead, as the DOWN
 * steps do. The DOWN steps also move rows that use a new value back to the old default first.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_services_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_sectors_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_sectors_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_sectors_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_sectors_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_sectors_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_pages_blocks_problem_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_problem_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_problem_items_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_pages_blocks_problem_items_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_pages_blocks_problem_items_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_pages_blocks_trust_points_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_trust_points_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_trust_points_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_pages_blocks_trust_points_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_pages_blocks_trust_points_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_pages_blocks_feature_grid_items_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_homepage_blocks_problem_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_homepage_blocks_problem_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_homepage_blocks_problem_items_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_homepage_blocks_problem_items_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_homepage_blocks_problem_items_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_homepage_blocks_trust_points_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_homepage_blocks_trust_points_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_homepage_blocks_trust_points_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_homepage_blocks_trust_points_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_homepage_blocks_trust_points_icon" ADD VALUE 'scan-eye';
  ALTER TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" ADD VALUE 'headset';
  ALTER TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" ADD VALUE 'file-text';
  ALTER TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" ADD VALUE 'trending';
  ALTER TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" ADD VALUE 'audio';
  ALTER TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" ADD VALUE 'scan-eye';
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'orbit'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_visual";
  CREATE TYPE "public"."enum_pages_blocks_hero_visual" AS ENUM('orbit', 'console', 'image', 'logo', 'none');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'orbit'::"public"."enum_pages_blocks_hero_visual";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE "public"."enum_pages_blocks_hero_visual" USING "visual"::"public"."enum_pages_blocks_hero_visual";
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE text;
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'orbit'::text;
  DROP TYPE "public"."enum_homepage_blocks_hero_visual";
  CREATE TYPE "public"."enum_homepage_blocks_hero_visual" AS ENUM('orbit', 'console', 'image', 'logo', 'none');
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'orbit'::"public"."enum_homepage_blocks_hero_visual";
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE "public"."enum_homepage_blocks_hero_visual" USING "visual"::"public"."enum_homepage_blocks_hero_visual";
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_pages_blocks_services_layout";
  CREATE TYPE "public"."enum_pages_blocks_services_layout" AS ENUM('grid', 'tabs', 'cards');
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_pages_blocks_services_layout";
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_pages_blocks_services_layout" USING "layout"::"public"."enum_pages_blocks_services_layout";
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DATA TYPE text;
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'grid'::text;
  DROP TYPE "public"."enum_homepage_blocks_services_layout";
  CREATE TYPE "public"."enum_homepage_blocks_services_layout" AS ENUM('grid', 'tabs', 'cards');
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'grid'::"public"."enum_homepage_blocks_services_layout";
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_homepage_blocks_services_layout" USING "layout"::"public"."enum_homepage_blocks_services_layout";
  CREATE TABLE "pages_blocks_hero_orbit_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_orbit_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_highlights_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_deliverables_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_steps_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_examples" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_examples_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "services_gallery_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services_faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_orbit_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "homepage_blocks_hero_orbit_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "services" ADD COLUMN "seo_og_image_id" integer;
  ALTER TABLE "services" ADD COLUMN "slug" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "headline" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "intro" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "seo_meta_title" varchar;
  ALTER TABLE "services_locales" ADD COLUMN "seo_meta_description" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "art_id" integer;
  ALTER TABLE "pages_blocks_cta" ADD COLUMN "image_id" integer;
  ALTER TABLE "media" ADD COLUMN "slot" varchar;
  ALTER TABLE "homepage_blocks_hero" ADD COLUMN "art_id" integer;
  ALTER TABLE "homepage_blocks_cta" ADD COLUMN "image_id" integer;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_all_services" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_services_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_service_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_deliverables" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_how_it_works" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_examples" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_service_questions" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_related_services" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_home" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_breadcrumb" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_service_cta_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_service_cta_text" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_request_service" varchar;
  ALTER TABLE "pages_blocks_hero_orbit_tags" ADD CONSTRAINT "pages_blocks_hero_orbit_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_orbit_tags_locales" ADD CONSTRAINT "pages_blocks_hero_orbit_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_orbit_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_highlights" ADD CONSTRAINT "services_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_highlights_locales" ADD CONSTRAINT "services_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables" ADD CONSTRAINT "services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables_locales" ADD CONSTRAINT "services_deliverables_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_deliverables"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_steps" ADD CONSTRAINT "services_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_steps_locales" ADD CONSTRAINT "services_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_examples" ADD CONSTRAINT "services_examples_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_examples_locales" ADD CONSTRAINT "services_examples_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_examples"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_gallery" ADD CONSTRAINT "services_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_gallery" ADD CONSTRAINT "services_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_gallery_locales" ADD CONSTRAINT "services_gallery_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs" ADD CONSTRAINT "services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs_locales" ADD CONSTRAINT "services_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_orbit_tags" ADD CONSTRAINT "homepage_blocks_hero_orbit_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_orbit_tags_locales" ADD CONSTRAINT "homepage_blocks_hero_orbit_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_orbit_tags"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_orbit_tags_order_idx" ON "pages_blocks_hero_orbit_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_orbit_tags_parent_id_idx" ON "pages_blocks_hero_orbit_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_orbit_tags_locales_locale_parent_id_unique" ON "pages_blocks_hero_orbit_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_orbit_tags_locales_parent_id_idx" ON "pages_blocks_hero_orbit_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "services_highlights_order_idx" ON "services_highlights" USING btree ("_order");
  CREATE INDEX "services_highlights_parent_id_idx" ON "services_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_highlights_locales_locale_parent_id_unique" ON "services_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_highlights_locales_parent_id_idx" ON "services_highlights_locales" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_order_idx" ON "services_deliverables" USING btree ("_order");
  CREATE INDEX "services_deliverables_parent_id_idx" ON "services_deliverables" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_deliverables_locales_locale_parent_id_unique" ON "services_deliverables_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_deliverables_locales_parent_id_idx" ON "services_deliverables_locales" USING btree ("_parent_id");
  CREATE INDEX "services_steps_order_idx" ON "services_steps" USING btree ("_order");
  CREATE INDEX "services_steps_parent_id_idx" ON "services_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_steps_locales_locale_parent_id_unique" ON "services_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_steps_locales_parent_id_idx" ON "services_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "services_examples_order_idx" ON "services_examples" USING btree ("_order");
  CREATE INDEX "services_examples_parent_id_idx" ON "services_examples" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_examples_locales_locale_parent_id_unique" ON "services_examples_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_examples_locales_parent_id_idx" ON "services_examples_locales" USING btree ("_parent_id");
  CREATE INDEX "services_gallery_order_idx" ON "services_gallery" USING btree ("_order");
  CREATE INDEX "services_gallery_parent_id_idx" ON "services_gallery" USING btree ("_parent_id");
  CREATE INDEX "services_gallery_image_idx" ON "services_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "services_gallery_locales_locale_parent_id_unique" ON "services_gallery_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_gallery_locales_parent_id_idx" ON "services_gallery_locales" USING btree ("_parent_id");
  CREATE INDEX "services_faqs_order_idx" ON "services_faqs" USING btree ("_order");
  CREATE INDEX "services_faqs_parent_id_idx" ON "services_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_faqs_locales_locale_parent_id_unique" ON "services_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_faqs_locales_parent_id_idx" ON "services_faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_orbit_tags_order_idx" ON "homepage_blocks_hero_orbit_tags" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_orbit_tags_parent_id_idx" ON "homepage_blocks_hero_orbit_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_orbit_tags_locales_locale_parent_id_uni" ON "homepage_blocks_hero_orbit_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_orbit_tags_locales_parent_id_idx" ON "homepage_blocks_hero_orbit_tags_locales" USING btree ("_parent_id");
  ALTER TABLE "services" ADD CONSTRAINT "services_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_art_id_media_id_fk" FOREIGN KEY ("art_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_art_id_media_id_fk" FOREIGN KEY ("art_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta" ADD CONSTRAINT "homepage_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_seo_seo_og_image_idx" ON "services" USING btree ("seo_og_image_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "pages_blocks_hero_art_idx" ON "pages_blocks_hero" USING btree ("art_id");
  CREATE INDEX "pages_blocks_cta_image_idx" ON "pages_blocks_cta" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_hero_art_idx" ON "homepage_blocks_hero" USING btree ("art_id");
  CREATE INDEX "homepage_blocks_cta_image_idx" ON "homepage_blocks_cta" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero_orbit_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_orbit_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_highlights_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_deliverables" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_deliverables_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_examples" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_examples_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_gallery_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_orbit_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_hero_orbit_tags_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_orbit_tags" CASCADE;
  DROP TABLE "pages_blocks_hero_orbit_tags_locales" CASCADE;
  DROP TABLE "services_highlights" CASCADE;
  DROP TABLE "services_highlights_locales" CASCADE;
  DROP TABLE "services_deliverables" CASCADE;
  DROP TABLE "services_deliverables_locales" CASCADE;
  DROP TABLE "services_steps" CASCADE;
  DROP TABLE "services_steps_locales" CASCADE;
  DROP TABLE "services_examples" CASCADE;
  DROP TABLE "services_examples_locales" CASCADE;
  DROP TABLE "services_gallery" CASCADE;
  DROP TABLE "services_gallery_locales" CASCADE;
  DROP TABLE "services_faqs" CASCADE;
  DROP TABLE "services_faqs_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero_orbit_tags" CASCADE;
  DROP TABLE "homepage_blocks_hero_orbit_tags_locales" CASCADE;
  ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_art_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_cta" DROP CONSTRAINT "pages_blocks_cta_image_id_media_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_seo_og_image_id_media_id_fk";
  
  ALTER TABLE "homepage_blocks_hero" DROP CONSTRAINT "homepage_blocks_hero_art_id_media_id_fk";
  
  ALTER TABLE "homepage_blocks_cta" DROP CONSTRAINT "homepage_blocks_cta_image_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE text;
  UPDATE "pages_blocks_hero" SET "visual" = 'console' WHERE "visual" = 'orbit';
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'console'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_visual";
  CREATE TYPE "public"."enum_pages_blocks_hero_visual" AS ENUM('console', 'image', 'logo', 'none');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'console'::"public"."enum_pages_blocks_hero_visual";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE "public"."enum_pages_blocks_hero_visual" USING "visual"::"public"."enum_pages_blocks_hero_visual";
  ALTER TABLE "pages_blocks_problem_items" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "pages_blocks_problem_items" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "pages_blocks_problem_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_pages_blocks_problem_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_problem_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "pages_blocks_problem_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_pages_blocks_problem_items_icon";
  ALTER TABLE "pages_blocks_problem_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_problem_items_icon" USING "icon"::"public"."enum_pages_blocks_problem_items_icon";
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DATA TYPE text;
  UPDATE "pages_blocks_services" SET "layout" = 'tabs' WHERE "layout" = 'grid';
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'tabs'::text;
  DROP TYPE "public"."enum_pages_blocks_services_layout";
  CREATE TYPE "public"."enum_pages_blocks_services_layout" AS ENUM('tabs', 'cards');
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'tabs'::"public"."enum_pages_blocks_services_layout";
  ALTER TABLE "pages_blocks_services" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_pages_blocks_services_layout" USING "layout"::"public"."enum_pages_blocks_services_layout";
  ALTER TABLE "pages_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "pages_blocks_how_we_work_steps" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "pages_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_pages_blocks_how_we_work_steps_icon";
  CREATE TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "pages_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_pages_blocks_how_we_work_steps_icon";
  ALTER TABLE "pages_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_how_we_work_steps_icon" USING "icon"::"public"."enum_pages_blocks_how_we_work_steps_icon";
  ALTER TABLE "pages_blocks_trust_points" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "pages_blocks_trust_points" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "pages_blocks_trust_points" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_pages_blocks_trust_points_icon";
  CREATE TYPE "public"."enum_pages_blocks_trust_points_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "pages_blocks_trust_points" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_pages_blocks_trust_points_icon";
  ALTER TABLE "pages_blocks_trust_points" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_trust_points_icon" USING "icon"::"public"."enum_pages_blocks_trust_points_icon";
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "pages_blocks_feature_grid_items" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_pages_blocks_feature_grid_items_icon";
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_pages_blocks_feature_grid_items_icon";
  ALTER TABLE "pages_blocks_feature_grid_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_feature_grid_items_icon" USING "icon"::"public"."enum_pages_blocks_feature_grid_items_icon";
  ALTER TABLE "services" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "services" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "services" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_services_icon";
  CREATE TYPE "public"."enum_services_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "services" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_services_icon";
  ALTER TABLE "services" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_services_icon" USING "icon"::"public"."enum_services_icon";
  ALTER TABLE "sectors" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "sectors" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "sectors" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_sectors_icon";
  CREATE TYPE "public"."enum_sectors_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "sectors" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_sectors_icon";
  ALTER TABLE "sectors" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_sectors_icon" USING "icon"::"public"."enum_sectors_icon";
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE text;
  UPDATE "homepage_blocks_hero" SET "visual" = 'console' WHERE "visual" = 'orbit';
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'console'::text;
  DROP TYPE "public"."enum_homepage_blocks_hero_visual";
  CREATE TYPE "public"."enum_homepage_blocks_hero_visual" AS ENUM('console', 'image', 'logo', 'none');
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DEFAULT 'console'::"public"."enum_homepage_blocks_hero_visual";
  ALTER TABLE "homepage_blocks_hero" ALTER COLUMN "visual" SET DATA TYPE "public"."enum_homepage_blocks_hero_visual" USING "visual"::"public"."enum_homepage_blocks_hero_visual";
  ALTER TABLE "homepage_blocks_problem_items" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "homepage_blocks_problem_items" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "homepage_blocks_problem_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_homepage_blocks_problem_items_icon";
  CREATE TYPE "public"."enum_homepage_blocks_problem_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "homepage_blocks_problem_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_homepage_blocks_problem_items_icon";
  ALTER TABLE "homepage_blocks_problem_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_homepage_blocks_problem_items_icon" USING "icon"::"public"."enum_homepage_blocks_problem_items_icon";
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DATA TYPE text;
  UPDATE "homepage_blocks_services" SET "layout" = 'tabs' WHERE "layout" = 'grid';
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'tabs'::text;
  DROP TYPE "public"."enum_homepage_blocks_services_layout";
  CREATE TYPE "public"."enum_homepage_blocks_services_layout" AS ENUM('tabs', 'cards');
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DEFAULT 'tabs'::"public"."enum_homepage_blocks_services_layout";
  ALTER TABLE "homepage_blocks_services" ALTER COLUMN "layout" SET DATA TYPE "public"."enum_homepage_blocks_services_layout" USING "layout"::"public"."enum_homepage_blocks_services_layout";
  ALTER TABLE "homepage_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "homepage_blocks_how_we_work_steps" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "homepage_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon";
  CREATE TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "homepage_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_homepage_blocks_how_we_work_steps_icon";
  ALTER TABLE "homepage_blocks_how_we_work_steps" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_homepage_blocks_how_we_work_steps_icon" USING "icon"::"public"."enum_homepage_blocks_how_we_work_steps_icon";
  ALTER TABLE "homepage_blocks_trust_points" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "homepage_blocks_trust_points" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "homepage_blocks_trust_points" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_homepage_blocks_trust_points_icon";
  CREATE TYPE "public"."enum_homepage_blocks_trust_points_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "homepage_blocks_trust_points" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_homepage_blocks_trust_points_icon";
  ALTER TABLE "homepage_blocks_trust_points" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_homepage_blocks_trust_points_icon" USING "icon"::"public"."enum_homepage_blocks_trust_points_icon";
  ALTER TABLE "homepage_blocks_feature_grid_items" ALTER COLUMN "icon" SET DATA TYPE text;
  UPDATE "homepage_blocks_feature_grid_items" SET "icon" = 'sparkles' WHERE "icon" IN ('headset', 'file-text', 'trending', 'audio', 'scan-eye');
  ALTER TABLE "homepage_blocks_feature_grid_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::text;
  DROP TYPE "public"."enum_homepage_blocks_feature_grid_items_icon";
  CREATE TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" AS ENUM('bot', 'workflow', 'chart', 'brain', 'database', 'shield', 'search', 'rocket', 'gauge', 'building', 'landmark', 'droplets', 'shopping', 'heart-pulse', 'graduation', 'truck', 'message', 'sparkles', 'lock', 'server', 'languages', 'handshake', 'target', 'layers');
  ALTER TABLE "homepage_blocks_feature_grid_items" ALTER COLUMN "icon" SET DEFAULT 'sparkles'::"public"."enum_homepage_blocks_feature_grid_items_icon";
  ALTER TABLE "homepage_blocks_feature_grid_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_homepage_blocks_feature_grid_items_icon" USING "icon"::"public"."enum_homepage_blocks_feature_grid_items_icon";
  DROP INDEX "pages_blocks_hero_art_idx";
  DROP INDEX "pages_blocks_cta_image_idx";
  DROP INDEX "services_seo_seo_og_image_idx";
  DROP INDEX "services_slug_idx";
  DROP INDEX "homepage_blocks_hero_art_idx";
  DROP INDEX "homepage_blocks_cta_image_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "art_id";
  ALTER TABLE "pages_blocks_cta" DROP COLUMN "image_id";
  ALTER TABLE "services" DROP COLUMN "seo_og_image_id";
  ALTER TABLE "services" DROP COLUMN "slug";
  ALTER TABLE "services_locales" DROP COLUMN "headline";
  ALTER TABLE "services_locales" DROP COLUMN "intro";
  ALTER TABLE "services_locales" DROP COLUMN "seo_meta_title";
  ALTER TABLE "services_locales" DROP COLUMN "seo_meta_description";
  ALTER TABLE "media" DROP COLUMN "slot";
  ALTER TABLE "homepage_blocks_hero" DROP COLUMN "art_id";
  ALTER TABLE "homepage_blocks_cta" DROP COLUMN "image_id";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_all_services";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_services_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_service_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_deliverables";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_how_it_works";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_examples";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_service_questions";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_related_services";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_home";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_breadcrumb";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_service_cta_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_service_cta_text";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_request_service";`)
}
