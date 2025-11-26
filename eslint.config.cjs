const rules = require('@speeki/eslint-config-frontend/eslint-standard');

module.exports = [
    {
        ignores: [
            '**/build/',
            '**/artifacts/',
            '**/docs/',
            'src/graphql/generated',
            '**/*.js',
            '**/*.json',
            '**/*.md',
            'vite.config.ts',
        ],
    },
].concat(rules);
