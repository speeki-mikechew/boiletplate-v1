import { __DEV__ } from '@speeki/client-admin';

import { cache } from '@graphql/cache';
import { links } from '@graphql/links';

import { ApolloClient } from '@apollo/client';

export const client = new ApolloClient({
    cache,
    devtools: {
        enabled: __DEV__,
        name: 'speeki-nicole-ai',
    },
    link: links,
});
