import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    documents: 'src/**/*.{gql,ts,tsx}',
    generates: {
        'src/graphql/generated/': {
            config: {
                defaultScalarType: 'unknown',
                enumsAsTypes: true,
                scalars: {
                    DateTime: 'Date',
                    HTML: 'string',
                    JWT: 'string',
                    URL: 'string',
                    UUID: 'string',
                },
                skipTypename: true,
                useConsts: true,
                useTypeImports: true,
            },
            plugins: [
                {
                    'named-operations-object': {
                        identifierName: 'OPERATIONS',
                    },
                },
                'typescript-apollo-client-helpers',
            ],
            preset: 'client',
            presetConfig: {
                fragmentMasking: false,
            },
        },
    },
    ignoreNoDocuments: true,
    overwrite: true,
    schema: [
        './schema.graphql',
        './node_modules/@speeki/client-admin/build/caSchema.graphql',
        // TODO: add file if some localTypeDefs needed
        './src/graphql/localTypeDefs.gql',
    ],
};

export default config;
