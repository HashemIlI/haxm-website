import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Each video now names its service and language, in place of the service's two video slots. The links
 * are copied across both ways: a video in a service's English slot becomes that service's English video,
 * and back. (A video in more than one slot keeps the last one copied.)
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_videos_language" AS ENUM('en', 'ar');
  ALTER TABLE "videos" ADD COLUMN "service_id" integer;
  ALTER TABLE "videos" ADD COLUMN "language" "enum_videos_language";
  UPDATE "videos" SET "service_id" = "services"."id", "language" = 'en' FROM "services" WHERE "services"."video_english_id" = "videos"."id";
  UPDATE "videos" SET "service_id" = "services"."id", "language" = 'ar' FROM "services" WHERE "services"."video_arabic_id" = "videos"."id";
  ALTER TABLE "services" DROP CONSTRAINT "services_video_english_id_videos_id_fk";

  ALTER TABLE "services" DROP CONSTRAINT "services_video_arabic_id_videos_id_fk";

  DROP INDEX "services_video_video_english_idx";
  DROP INDEX "services_video_video_arabic_idx";
  ALTER TABLE "services" DROP COLUMN "video_english_id";
  ALTER TABLE "services" DROP COLUMN "video_arabic_id";
  ALTER TABLE "videos" ADD CONSTRAINT "videos_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "videos_service_idx" ON "videos" USING btree ("service_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services" ADD COLUMN "video_english_id" integer;
  ALTER TABLE "services" ADD COLUMN "video_arabic_id" integer;
  UPDATE "services" SET "video_english_id" = "videos"."id" FROM "videos" WHERE "videos"."service_id" = "services"."id" AND "videos"."language" = 'en';
  UPDATE "services" SET "video_arabic_id" = "videos"."id" FROM "videos" WHERE "videos"."service_id" = "services"."id" AND "videos"."language" = 'ar';
  ALTER TABLE "services" ADD CONSTRAINT "services_video_english_id_videos_id_fk" FOREIGN KEY ("video_english_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services" ADD CONSTRAINT "services_video_arabic_id_videos_id_fk" FOREIGN KEY ("video_arabic_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "services_video_video_english_idx" ON "services" USING btree ("video_english_id");
  CREATE INDEX "services_video_video_arabic_idx" ON "services" USING btree ("video_arabic_id");
  ALTER TABLE "videos" DROP CONSTRAINT "videos_service_id_services_id_fk";

  DROP INDEX "videos_service_idx";
  ALTER TABLE "videos" DROP COLUMN "service_id";
  ALTER TABLE "videos" DROP COLUMN "language";
  DROP TYPE "public"."enum_videos_language";`)
}
