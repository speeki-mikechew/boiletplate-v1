import '@speeki/storage-manager';

declare module '@speeki/storage-manager' {
    export interface DefaultStorageKeys {
        graphRefreshToken: string;
        graphSessionToken: string;
        graphqlUrl: string;
        token: string;
    }
}
