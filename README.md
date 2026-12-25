# Walcron - a personal website

[![Build Status](https://img.shields.io/github/actions/workflow/status/yoonghan/yoonghan.github.io/merge.yml)](https://github.com/yoonghan/yoonghan.github.io/actions?query=workflow%3A"Report+merged+result+on+main")
[![codecov](https://codecov.io/gh/yoonghan/yoonghan.github.io/graph/badge.svg?token=HPWQMQPPS1)](https://codecov.io/gh/yoonghan/yoonghan.github.io)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=yoonghan_yoonghan.github.io&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=yoonghan_yoonghan.github.io)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=yoonghan_yoonghan.github.io&metric=bugs)](https://sonarcloud.io/summary/new_code?id=yoonghan_yoonghan.github.io)
[![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=yoonghan_yoonghan.github.io&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=yoonghan_yoonghan.github.io)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=yoonghan_yoonghan.github.io&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=yoonghan_yoonghan.github.io)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=yoonghan_yoonghan.github.io&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=yoonghan_yoonghan.github.io)

---

A personal website for self-learning interest. We host our website in 2 locations:

- [Vercel](https://www.walcron.com)
- [Github Pages](https://yoonghan.github.io)

```mermaid
flowchart LR;
    vercel[NextJS in Vercel] --> github[Static in Github pages];
```

## How to Use
<details>
    <summary>Starting up locally</summary>

    In your terminal, run the following command:

    For local execution:

    ```bash
    npm run dev
    ```
</details>
<details>
    <summary>Testing</summary>
    For test with watch

    ```bash
    npm run test
    ```

    For test coverage

    ```bash
    npm run test:ci
    ```

    For visual regression (Playwright screenshots) - regression for view and approve website design UI
    **Note**: that browser executes differently in OS, especially font's. In this case use the approved snapshots generated on Linux (CI), baselines are suffixed `-linux.png`.

    ```bash
    npm run visual:test  //To test
    npm run visual:approve // Approve the new website ok
    ```

    To stop animation, append query string to use `animate-none` class

    ```js
    ?animate=none
    ```
</details>
<details>
    <summary>Package analysing</summary>
    For package analysing, do not check-in as it contains alot of security issues.

    ```bash
    npm install @next/bundle-analyzer
    # Wrap next.config.js with withBundleAnalyzer({...})
    npx next build
    ```
</details>
<details>
    <summary>Linting and prettifier check</summary>
    For linting and prettifier check

    ```bash
    npm run lint
    ```
</details>

## Setting environments
<details>
    <summary>Local environment settings</summary>

    1. Install Vercel Cli, with `npm i -g vercel`
    2. Pull all the environment into local with `vercel env pull .env.local`. This wil create an environment straight for testing. Incase, there are reset of environment to setup in Vercel, refer to .env file.
</details>

<details>
    <summary>Setting environments in Vercel</summary>

    1. CORS_ALLOW_ORIGIN - for whitelisting /api url defined in next.config.js to external apps.
    2. NEXT_PUBLIC_SITE_URL - configure for static site to call api. Overrides blank with https://www.walcron.com.
    3. NEXT_PUBLIC_API_SITE_URL - Indicate local api is url.
    4. NEXT_PUBLIC_GA_4_ID - Google 4 Tag Manager Ids
</details>

<details>
    <summary>Github Control Node version</summary>

    Set via Settings -> Secret and Variables -> Actions -> Variables -> Repository Variables. Add NODE_VERSION with value 22.
</details>

## Run Github workflows

![GitHub Workflow Architecture](public/img/workflow-architecture.svg)

In case there is a need to generate a new approved visual snapshot.

<details>
    <summary>Using Github Actions</summary>

    1. In github, go to _Actions_ tab.
    2. Select 'Create Approved Snapshot By File'.
    3. Click on 'Run workflow'
    4. Enter the vercel/public website to generate an approved website domain. Without http, e.g. https:\/\/www.walcron.com to www.walcron.com
    5. Manually enter a valid branch it can checkout, e.g. develop.

</details>
<details>
    <summary>By pull request / action</summary>

    1. Download the artifacts generated in "Summary" of the latest build. Copy the `*-actual.png` files, renaming to the expected name (drop `-actual`), into `src/__e2e__/visual.spec.ts-snapshots/`.
</details>
<details>
    <summary>Auto approval _(Recommended)_</summary>

    1. Get the latest pipeline no from _snapshotcheck.sh_ output from previous failed _Validation_ workflow.
    2. OR view latest running script in github's _Actions_ tab for _Validation_ workflow.
    3. Execute the command below and it will auto-approve and rerun _Validation_ workflow again.
    ```bash
    echo ${running no# +1} > visual.approve
    git add visual.approve
    git push
    ```

    _Note:_ Add create PAT, personal profile -> Developer Settings -> Fine Grain Token -> Actions(R)/Commit Statues(RW)/Contents(RW)/Metadata(R)
</details>

## Deployment
<details>
    <summary>Deployment to Vercel</summary>

    1. Required an NPM token for private repository. See "Deployment for Github NPM_TOKEN for private repo"
    2. Login locally into github NPM repo with the PAT.

    `npm login --scope=@yoonghan --auth-type=legacy --registry=https://npm.pkg.github.com/`

    3. Copy in ~/.npmrc into vercel's variable NPM_RC. Basically the variable will contain:

    ```
    //npm.pkg.github.com/:_authToken=...
    @yoonghan:registry=https://npm.pkg.github.com/
    ```
</details>

<details>
    <summary>Deployment for Github NPM_TOKEN for private repo</summary>

    1. For accessing private repo, please allow Profile -> Settings -> Personal Access Token (classic), open read:packages (basically the same as vercel deployment). For more info refer: https://docs.github.com/en/packages/working-with-a-github-packages-registry. Add as Github secret in Settings->Secrets And variable and add NPM_TOKEN key. NOTE: During npm install NODE_AUTH_TOKEN variable is read instead.
    2. Workflow requires
    3. registry-url in checkout action,
    4. NODE_AUTH_TOKEN env. If the workflow is callable, use "secrets: inherit", else secret cannot be shown. To test print with `echo ${#NODE_AUTH_TOKEN}` and should return some integer values.
    5. Same/extra NPM_TOKEN needs to be created for dependabot under Profile -> Security -> Dependabot.
</details>

## External Systems

<details>
    <summary>Bug fixes in Vercel/NextJS</summary>

    1. NextJS on vercel re-uses .next build cache. This sometimes creates an issue, e.g. a page that was once deployed as AMP will forever be recognized as AMP until the cache is cleared.
    2. To build without previous build cache; click redeploy button from Vercel dashboard (a menu from the 3 vertical dots) and uncheck "Build with previous build cache".
</details>

<details>
    <summary>To generate static site in NextJS</summary>

    1. Add `output: "export"` to `next.config.js`. This will generate a static site that can be hosted on any static hosting provider.
    2. Remove _/api_ folder as this contains "use server" which is not allowed in static site.
    3. Process.env variable are required for client side access. Ease setup is to use `vercel env pull` to pull the environment variables from Vercel.
    4. Run `npx serve@latest out` to test locally.
</details>

<details>
    <summary>Rust Webassembly</summary>

    1. To regenerate new Wasm from webassembly, run the command below:
    2. The scripts include a custom .gitignore.
    3. Incase wanted to run rust:test, remove --headless and browse with https://localhost:8000. Failed to run it in MacOS.

    ```
    npm run rust:generate
    npm run rust:test //test rust running on browser
    ```
</details>

<details>
    <summary>Opentelemetry view</summary>

    1. Set variables configured in axiom to view telemetry AXIOM_API_TOKEN and AXIOM_DATASET_NAME.
    2. To show open telemetry logs, run OTEL_LOG_LEVEL=debug.
</details>

<details>
    <summary>Using Vibe code.</summary>

    Adding Gemini capabilities to understand the project. Instructions are added into Gemini.md. Also supported for Antigravity.
</details>

<details>
    <summary>Mermaid generator</summary>

    ```bash
    npm run generate:mermaid
    ```
</details>
