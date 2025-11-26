import { Knowledge_Library_Source } from '@graphql/generated/graphql';

export const formatSourceName = (source: Knowledge_Library_Source): string => {
    return source
        .split('_')
        .map(
            (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(' ');
};
