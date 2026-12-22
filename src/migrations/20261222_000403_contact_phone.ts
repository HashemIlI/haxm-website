import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_site_settings_social_links_platform" ADD VALUE 'tiktok' BEFORE 'youtube';
  ALTER TABLE "pages_blocks_contact_locales" ADD COLUMN "info_labels_phone" varchar;
  ALTER TABLE "homepage_blocks_contact_locales" ADD COLUMN "info_labels_phone" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "phone" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "ui_texts_phone_label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_social_links" ALTER COLUMN "platform" SET DATA TYPE text;
  DROP TYPE "public"."enum_site_settings_social_links_platform";
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('linkedin', 'x', 'github', 'instagram', 'youtube', 'facebook');
  ALTER TABLE "site_settings_social_links" ALTER COLUMN "platform" SET DATA TYPE "public"."enum_site_settings_social_links_platform" USING "platform"::"public"."enum_site_settings_social_links_platform";
  ALTER TABLE "pages_blocks_contact_locales" DROP COLUMN "info_labels_phone";
  ALTER TABLE "homepage_blocks_contact_locales" DROP COLUMN "info_labels_phone";
  ALTER TABLE "site_settings" DROP COLUMN "phone";
  ALTER TABLE "site_settings_locales" DROP COLUMN "ui_texts_phone_label";`)
}
