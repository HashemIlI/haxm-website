import * as migration_20261219_143644_initial from './20261219_143644_initial';
import * as migration_20261219_155422_blob_storage_fields from './20261219_155422_blob_storage_fields';
import * as migration_20261219_164157_design_v2 from './20261219_164157_design_v2';
import * as migration_20261219_173524_remove_unused_ui_texts from './20261219_173524_remove_unused_ui_texts';
import * as migration_20261219_223453_service_pages from './20261219_223453_service_pages';
import * as migration_20261221_143312_english_first from './20261221_143312_english_first';
import * as migration_20261221_154624_service_videos from './20261221_154624_service_videos';
import * as migration_20261221_192220_video_service_language from './20261221_192220_video_service_language';
import * as migration_20261222_000403_contact_phone from './20261222_000403_contact_phone';
import * as migration_20261222_075411_seo_fields from './20261222_075411_seo_fields';

export const migrations = [
  {
    up: migration_20261219_143644_initial.up,
    down: migration_20261219_143644_initial.down,
    name: '20261219_143644_initial',
  },
  {
    up: migration_20261219_155422_blob_storage_fields.up,
    down: migration_20261219_155422_blob_storage_fields.down,
    name: '20261219_155422_blob_storage_fields',
  },
  {
    up: migration_20261219_164157_design_v2.up,
    down: migration_20261219_164157_design_v2.down,
    name: '20261219_164157_design_v2',
  },
  {
    up: migration_20261219_173524_remove_unused_ui_texts.up,
    down: migration_20261219_173524_remove_unused_ui_texts.down,
    name: '20261219_173524_remove_unused_ui_texts',
  },
  {
    up: migration_20261219_223453_service_pages.up,
    down: migration_20261219_223453_service_pages.down,
    name: '20261219_223453_service_pages',
  },
  {
    up: migration_20261221_143312_english_first.up,
    down: migration_20261221_143312_english_first.down,
    name: '20261221_143312_english_first',
  },
  {
    up: migration_20261221_154624_service_videos.up,
    down: migration_20261221_154624_service_videos.down,
    name: '20261221_154624_service_videos',
  },
  {
    up: migration_20261221_192220_video_service_language.up,
    down: migration_20261221_192220_video_service_language.down,
    name: '20261221_192220_video_service_language',
  },
  {
    up: migration_20261222_000403_contact_phone.up,
    down: migration_20261222_000403_contact_phone.down,
    name: '20261222_000403_contact_phone',
  },
  {
    up: migration_20261222_075411_seo_fields.up,
    down: migration_20261222_075411_seo_fields.down,
    name: '20261222_075411_seo_fields'
  },
];
