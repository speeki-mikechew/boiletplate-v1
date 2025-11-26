import { CA_ENVS } from '@speeki/client-admin';
import '@speeki/frontend-utils';

type CaEnvs = typeof CA_ENVS;

declare module '@speeki/frontend-utils' {
    export interface DefaultEnvsKeys extends CaEnvs {}
}
