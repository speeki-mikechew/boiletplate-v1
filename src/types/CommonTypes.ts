import { FEATURE, PERMISSION } from '@speeki/dictionary';

export type DeepPartial<T> = T extends object
    ? {
          [P in keyof T]?: DeepPartial<T[P]>;
      }
    : T;

export type Permissions = keyof typeof PERMISSION | keyof typeof FEATURE;
