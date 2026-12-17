import tsEslint from '@typescript-eslint/eslint-plugin';
import noOnlyTests from 'eslint-plugin-no-only-tests';

// Adjusts the typescript config for Playwright tests: add it after that config.
export default [
    {
        files: ['**/*.ts?(x)'],
        plugins: {
            '@typescript-eslint': tsEslint,
            'no-only-tests': noOnlyTests,
        },
        rules: {
            'no-only-tests/no-only-tests': 'error',
            'class-methods-use-this': 'warn',
            'no-await-in-loop': 'off',
            'no-restricted-globals': 'off',
            'no-restricted-syntax': 'off',
            'require-await': 'off',
            'import/no-extraneous-dependencies': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unsafe-return': 'off',
            '@typescript-eslint/no-non-null-assertion': 'off',
            '@typescript-eslint/no-unused-vars': ['error', {
                ignoreRestSiblings: true,
                caughtErrors: 'none',
            }],
            '@typescript-eslint/explicit-function-return-type': ['error', {
                allowExpressions: true,
            }],
        },
    },
];
