import * as migration_20261219_143644_initial from './20261219_143644_initial';
import * as migration_20261219_155422_blob_storage_fields from './20261219_155422_blob_storage_fields';

export const migrations = [
  {
    up: migration_20261219_143644_initial.up,
    down: migration_20261219_143644_initial.down,
    name: '20261219_143644_initial',
  },
  {
    up: migration_20261219_155422_blob_storage_fields.up,
    down: migration_20261219_155422_blob_storage_fields.down,
    name: '20261219_155422_blob_storage_fields'
  },
];
