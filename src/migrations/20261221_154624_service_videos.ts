import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "videos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT 'videos',
  	"_objectkey" varchar,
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
  	"focal_y" numeric
  );
  
  ALTER TABLE "services" ADD COLUMN "video_english_id" integer;
  ALTER TABLE "services" ADD COLUMN "video_arabic_id" integer;
  ALTER TABLE "services" ADD COLUMN "video_cover_id" integer;
  ALTER TABLE "services_locales" ADD COLUMN "video_text" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "videos_id" integer;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_video_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_watch_video" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_play_video" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_watch_again" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_video_badge" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_video_in_other" varchar;
  CREATE INDEX "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
  CREATE INDEX "videos_created_at_idx" ON "videos" USING btree ("created_at");
  CREATE UNIQUE INDEX "videos_filename_idx" ON "videos" USING btree ("filename");
  ALTER TABLE "services" ADD CONSTRAINT "services_video_english_id_videos_id_fk" FOREIGN KEY ("video_english_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_video_arabic_id_videos_id_fk" FOREIGN KEY ("video_arabic_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_video_cover_id_media_id_fk" FOREIGN KEY ("video_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_video_video_english_idx" ON "services" USING btree ("video_english_id");
  CREATE INDEX "services_video_video_arabic_idx" ON "services" USING btree ("video_arabic_id");
  CREATE INDEX "services_video_video_cover_idx" ON "services" USING btree ("video_cover_id");
  CREATE INDEX "payload_locked_documents_rels_videos_id_idx" ON "payload_locked_documents_rels" USING btree ("videos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // The videos table goes last: dropping it first (as generated) also drops the constraints that point
  // at it, and the lines that drop them by name would then fail.
  await db.execute(sql`
   ALTER TABLE "services" DROP CONSTRAINT "services_video_english_id_videos_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_video_arabic_id_videos_id_fk";
  
  ALTER TABLE "services" DROP CONSTRAINT "services_video_cover_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_videos_fk";
  
  DROP INDEX "services_video_video_english_idx";
  DROP INDEX "services_video_video_arabic_idx";
  DROP INDEX "services_video_video_cover_idx";
  DROP INDEX "payload_locked_documents_rels_videos_id_idx";
  ALTER TABLE "services" DROP COLUMN "video_english_id";
  ALTER TABLE "services" DROP COLUMN "video_arabic_id";
  ALTER TABLE "services" DROP COLUMN "video_cover_id";
  ALTER TABLE "services_locales" DROP COLUMN "video_text";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "videos_id";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_video_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_watch_video";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_play_video";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_watch_again";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_video_badge";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_video_in_other";
  ALTER TABLE "videos" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "videos" CASCADE;`)
}
