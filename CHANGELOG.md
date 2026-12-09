# Changelog

All notable changes to this project will be documented in this file.

## [1.22.1](https://github.com/ops4life/claude4ops/compare/v1.22.0...v1.22.1) (2026-12-09)


### Bug Fixes

* **pages:** add dedicated square SVG favicon ([19fd261](https://github.com/ops4life/claude4ops/commit/19fd2617834a76611809e118c447d52d7160b824))

# [1.22.0](https://github.com/ops4life/claude4ops/compare/v1.21.0...v1.22.0) (2026-12-09)


### Features

* **pages:** add GitHub Pages site and deployment workflow ([4115102](https://github.com/ops4life/claude4ops/commit/41151028fbe12289b203a223335542df81b57ce1))

# [1.21.0](https://github.com/ops4life/claude4ops/compare/v1.20.0...v1.21.0) (2026-12-09)


### Features

* **install:** install and update the repo-setup skill ([#31](https://github.com/ops4life/claude4ops/issues/31)) ([f85dba7](https://github.com/ops4life/claude4ops/commit/f85dba718c5755c6fdeaaba509d3deb7d3d449c1))

# [1.20.0](https://github.com/ops4life/claude4ops/compare/v1.19.1...v1.20.0) (2026-12-09)


### Features

* **skills:** add repo-setup skill ([#30](https://github.com/ops4life/claude4ops/issues/30)) ([4a8f242](https://github.com/ops4life/claude4ops/commit/4a8f24258feb530066e9eb77708bc1d8a292c3f3))

## [1.19.1](https://github.com/ops4life/claude4ops/compare/v1.19.0...v1.19.1) (2026-11-23)


### Bug Fixes

* **convert:** accept bare [@path](https://github.com/path) imports for Gemini ([#28](https://github.com/ops4life/claude4ops/issues/28)) ([33aaa66](https://github.com/ops4life/claude4ops/commit/33aaa66528c7d1b46f64b0154b2d0b52e4286457))

# [1.19.0](https://github.com/ops4life/claude4ops/compare/v1.18.0...v1.19.0) (2026-11-23)


### Features

* **convert:** generate PLAYBOOKS.md from Claude Code skills ([#27](https://github.com/ops4life/claude4ops/issues/27)) ([66ae966](https://github.com/ops4life/claude4ops/commit/66ae9669e0456480528e90c7c64ecee2b22e7961))

# [1.18.0](https://github.com/ops4life/claude4ops/compare/v1.17.0...v1.18.0) (2026-11-23)


### Features

* **convert:** generate .gemini/settings.json from permissions and MCP servers ([#26](https://github.com/ops4life/claude4ops/issues/26)) ([e44848a](https://github.com/ops4life/claude4ops/commit/e44848a29cdbc2070fe2eb4fd9e461c4aa16def7)), closes [#15](https://github.com/ops4life/claude4ops/issues/15) [#14](https://github.com/ops4life/claude4ops/issues/14)

# [1.17.0](https://github.com/ops4life/claude4ops/compare/v1.16.0...v1.17.0) (2026-11-23)


### Features

* **convert:** keep native @ imports for Gemini CLI ([#25](https://github.com/ops4life/claude4ops/issues/25)) ([e7eb6f6](https://github.com/ops4life/claude4ops/commit/e7eb6f6f1a557ecda5720bbb208870ccf93f7482))

# [1.16.0](https://github.com/ops4life/claude4ops/compare/v1.15.2...v1.16.0) (2026-11-23)


### Features

* **convert:** inline [@file](https://github.com/file) imports ([#24](https://github.com/ops4life/claude4ops/issues/24)) ([66d2da3](https://github.com/ops4life/claude4ops/commit/66d2da39fb3831b1ddb570c76c85ff512d315cc9)), closes [#13](https://github.com/ops4life/claude4ops/issues/13)

## [1.15.2](https://github.com/ops4life/claude4ops/compare/v1.15.1...v1.15.2) (2026-10-26)


### Bug Fixes

* **ci:** bump semantic_version to 24 ([#20](https://github.com/ops4life/claude4ops/issues/20)) ([90e4bf4](https://github.com/ops4life/claude4ops/commit/90e4bf48df791dd6b18603291364116f61bd96bc))

## [1.15.1](https://github.com/ops4life/claude4ops/compare/v1.15.0...v1.15.1) (2026-06-05)


### Bug Fixes

* rename docling skill to claude4ops:docling and add skip-if-installed checks ([e0da058](https://github.com/ops4life/claude4ops/commit/e0da05844d9d7562031a9023ca13a4ff015f84c1))

# [1.15.0](https://github.com/ops4life/claude4ops/compare/v1.14.1...v1.15.0) (2026-06-05)


### Features

* add convert skill for migrating Claude Code workflows to other AI tools ([c98ec90](https://github.com/ops4life/claude4ops/commit/c98ec908f29bde6255a336b847e9462c63093bcf)), closes [#10](https://github.com/ops4life/claude4ops/issues/10)

## [1.14.1](https://github.com/ops4life/claude4ops/compare/v1.14.0...v1.14.1) (2026-06-05)


### Bug Fixes

* truncate long branch names to 30 chars in statusline ([75bbc1e](https://github.com/ops4life/claude4ops/commit/75bbc1e002b40ac0ee6b7238ce2ac58beecbeec7))

# [1.14.0](https://github.com/ops4life/claude4ops/compare/v1.13.2...v1.14.0) (2026-06-05)


### Features

* add update command and remove stale heredocs from install ([5c776d5](https://github.com/ops4life/claude4ops/commit/5c776d5a4c3a6dacfb8a9a560ba9a53fa1e5d4b2))

## [1.13.2](https://github.com/ops4life/claude4ops/compare/v1.13.1...v1.13.2) (2026-06-05)


### Bug Fixes

* replace ANSI escape codes with PS-native color in statusline PS1 ([eaedcda](https://github.com/ops4life/claude4ops/commit/eaedcda4e88f9e825ef2ab4c3752ae12127d62cf))

## [1.13.1](https://github.com/ops4life/claude4ops/compare/v1.13.0...v1.13.1) (2026-06-05)


### Bug Fixes

* shorten cwd to last 2 path segments in statusline ([a2e911e](https://github.com/ops4life/claude4ops/commit/a2e911e13ec9cb66561e25664ec61d90d427c4ef))

# [1.13.0](https://github.com/ops4life/claude4ops/compare/v1.12.0...v1.13.0) (2026-06-05)


### Features

* add cwd and git branch to statusline ([3558c8a](https://github.com/ops4life/claude4ops/commit/3558c8a6814baeabdb8111f57c8c2d1988673968))

# [1.12.0](https://github.com/ops4life/claude4ops/compare/v1.11.3...v1.12.0) (2026-06-05)


### Features

* modernize statusline bars with color, Windows PS1 support, weekly reset time ([a1c9064](https://github.com/ops4life/claude4ops/commit/a1c906489e9ab70078b72d4be42563412ed44344))

## [1.11.3](https://github.com/ops4life/claude4ops/compare/v1.11.2...v1.11.3) (2026-06-05)


### Bug Fixes

* install RTK on Windows using native binary with CLAUDE.md injection mode ([4717f83](https://github.com/ops4life/claude4ops/commit/4717f83e713ca5ee4d97c97e6346364b8a257b1a))

## [1.11.2](https://github.com/ops4life/claude4ops/compare/v1.11.1...v1.11.2) (2026-06-05)


### Bug Fixes

* sync statusline script in install.md with scripts/statusline-command.sh ([a9f5750](https://github.com/ops4life/claude4ops/commit/a9f5750e679a70172165ef6512a6f2ac51e26dfd))

## [1.11.1](https://github.com/ops4life/claude4ops/compare/v1.11.0...v1.11.1) (2026-06-05)


### Bug Fixes

* clarify component selection question and All option description ([8ee2a4b](https://github.com/ops4life/claude4ops/commit/8ee2a4b87d2a78e9817dc84fd002fee126de2833))

# [1.11.0](https://github.com/ops4life/claude4ops/compare/v1.10.0...v1.11.0) (2026-06-05)


### Features

* enhance statusline bar with ANSI colors and Unicode block chars ([f4c8f86](https://github.com/ops4life/claude4ops/commit/f4c8f8631218cfb0d64d471aeed31293d96877e2))

# [1.10.0](https://github.com/ops4life/claude4ops/compare/v1.9.0...v1.10.0) (2026-06-05)


### Features

* add multi-platform support for Linux, macOS, and Windows ([42564db](https://github.com/ops4life/claude4ops/commit/42564db5431600c6b58b0d06824b911ae92dbef5))
* add Plugins component to install command ([e2afb21](https://github.com/ops4life/claude4ops/commit/e2afb217eca4b8e65b146d6c2eebfedf54c1bf0d))

# [1.9.0](https://github.com/ops4life/claude4ops/compare/v1.8.0...v1.9.0) (2026-05-20)


### Bug Fixes

* add shell reload note to summary for RTK PATH changes ([7759476](https://github.com/ops4life/claude4ops/commit/7759476eeccd536db41885d0280b6b33d87d101a))
* clarify Optimization conditional selection and tighten PATH grep ([1148b1d](https://github.com/ops4life/claude4ops/commit/1148b1de73fc68df04cd8b1a880352823d65e2b8))
* explicit Optimization section guard and sub-selection input handling ([dd8d903](https://github.com/ops4life/claude4ops/commit/dd8d9034e680a064177655ba1e8a15788d78504b))


### Features

* add Optimization install block (RTK + Caveman) to install wizard ([2f92a62](https://github.com/ops4life/claude4ops/commit/2f92a627c7666cd9dab4be978e4471275fafdf4f))
* add Optimization to install component menu ([cec5765](https://github.com/ops4life/claude4ops/commit/cec5765fa3d490793e549a602eec0bba8ac1666f))
* add Optimization to install summary output ([fc98b20](https://github.com/ops4life/claude4ops/commit/fc98b20ce26d0e3ace263deea2d4e22ce80f7e90))

# [1.8.0](https://github.com/ops4life/claude4ops/compare/v1.7.1...v1.8.0) (2026-05-20)


### Features

* add pre-commit config with gitleaks, shellcheck, yamllint, and local hooks ([d29da1b](https://github.com/ops4life/claude4ops/commit/d29da1b40279ceba389fd1822bf22f655954240c))
* add VSCode configuration files for extensions and settings ([fb37db9](https://github.com/ops4life/claude4ops/commit/fb37db9900a2fe8b04dc11cfd43b3a4b91b64481))

## [1.7.1](https://github.com/ops4life/claude4ops/compare/v1.7.0...v1.7.1) (2026-05-20)


### Bug Fixes

* SC2015 shellcheck warning in auto-lint.sh ([d8dc993](https://github.com/ops4life/claude4ops/commit/d8dc99361e9bc9bb2a2e70999341de94c8312ef6))

# [1.7.0](https://github.com/ops4life/claude4ops/compare/v1.6.0...v1.7.0) (2026-05-20)


### Features

* add CI workflow, pre-commit hook, and dev setup script ([8bbf503](https://github.com/ops4life/claude4ops/commit/8bbf5038ff647c6c055601f5e2faaa9a9b169f73))

# [1.6.0](https://github.com/ops4life/claude4ops/compare/v1.5.0...v1.6.0) (2026-05-20)


### Features

* add select-all option to install component selection ([5e46ee8](https://github.com/ops4life/claude4ops/commit/5e46ee8bf5fabd32cd787cd84b03976e54e77040))

# [1.5.0](https://github.com/ops4life/claude4ops/compare/v1.4.0...v1.5.0) (2026-05-20)


### Features

* replace setup.sh with /claude4ops:install plugin command ([abc417a](https://github.com/ops4life/claude4ops/commit/abc417afa5b2840e76e466449fa153d50011ac66))

# [1.4.0](https://github.com/ops4life/claude4ops/compare/v1.3.0...v1.4.0) (2026-05-20)


### Features

* add rules install to setup.sh and plugin install ([b5e6654](https://github.com/ops4life/claude4ops/commit/b5e66543c4b419f01996c807c5e191ff9150f1a8))

# [1.3.0](https://github.com/ops4life/claude4ops/compare/v1.2.0...v1.3.0) (2026-05-20)


### Features

* add git workflow rule for commit and push order ([0b2198e](https://github.com/ops4life/claude4ops/commit/0b2198e9595650c77ae0cabe4ce76eb373ad137d))

# [1.2.0](https://github.com/ops4life/claude4ops/compare/v1.1.0...v1.2.0) (2026-05-20)


### Features

* add docling skill and --skills flag to setup.sh ([e3429bc](https://github.com/ops4life/claude4ops/commit/e3429bcc839e9f97cbcb3df61159b75302269399))

# [1.1.0](https://github.com/ops4life/claude4ops/compare/v1.0.0...v1.1.0) (2026-05-20)


### Features

* add setup.sh and reorganize dotfiles into scripts/ ([3ce5110](https://github.com/ops4life/claude4ops/commit/3ce51104ac5d2ddd61930fed7d388aede84681da))
* **cicd:** add ship pipeline, pr-review, hooks, and mcp-setup commands ([b3808a1](https://github.com/ops4life/claude4ops/commit/b3808a11a8eb5c3326062e26932e5937b7bb82ed))
* merge claude-dotfiles into project as dotfiles/ ([8faf129](https://github.com/ops4life/claude4ops/commit/8faf129fcf35cac15fc7bad15cce206d5ae4aaba))

# 1.0.0 (2025-11-09)


### Bug Fixes

* **plugin:** resolve plugin validation errors and improve documentation ([c125223](https://github.com/ops4life/claude4ops/commit/c125223c9efc8b48a225c5a5eed7823ff30f57b4))


### Features

* **ci:** add branch protection to prevent direct commits to main ([940cfd0](https://github.com/ops4life/claude4ops/commit/940cfd0c4c2282f77fd554d1b45560aa36ef6cb7))
* **plugin:** implement comprehensive devops toolkit ([1ac32f5](https://github.com/ops4life/claude4ops/commit/1ac32f543522b8813e57c1d389a485296686bb11))
* **release:** implement automated release with semantic-release ([1b80efa](https://github.com/ops4life/claude4ops/commit/1b80efab1f933526fccc8719117d520e0d266cfc))
* **release:** implement automated release workflow ([3842dab](https://github.com/ops4life/claude4ops/commit/3842dabfdac880c6af57ceb88e01a1bf0fcf4aee))
