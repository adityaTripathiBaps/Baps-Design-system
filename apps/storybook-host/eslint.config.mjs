import nx from "@nx/eslint-plugin";
import baseConfig from "../../eslint.config.mjs";

export default [
    ...nx.configs["flat/angular"],
    ...nx.configs["flat/angular-template"],
    ...baseConfig,
    {
        files: [
            "**/*.ts"
        ],
        rules: {
            "@angular-eslint/directive-selector": [
                "error",
                {
                    type: "attribute",
                    prefix: "baps",
                    style: "camelCase"
                }
            ],
            "@angular-eslint/component-selector": [
                "error",
                {
                    type: "element",
                    prefix: "baps",
                    style: "kebab-case"
                }
            ]
        }
    },
    {
        // The docs blocks read generated DATA, not code: the token JSON (the
        // Foundations pages) and Compodoc's documentation.json (the Copy prompt's
        // real selectors and inputs). Neither is a package entry point, so the
        // boundary rule's "import by npm scope" has nothing to point at.
        files: [
            "**/.storybook/blocks/**/*.tsx"
        ],
        rules: {
            "@nx/enforce-module-boundaries": [
                "error",
                {
                    enforceBuildableLibDependency: true,
                    allow: [
                        "^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$",
                        "^(\\.\\./)+libs/tokens/(build/json|src/source)/[\\w.-]+\\.json$",
                        "^(\\.\\./)+documentation\\.json$"
                    ],
                    depConstraints: [
                        {
                            sourceTag: "*",
                            onlyDependOnLibsWithTags: [
                                "*"
                            ]
                        }
                    ]
                }
            ]
        }
    },
    {
        files: [
            "**/*.html"
        ],
        // Override or add rules here
        rules: {}
    }
];
