# npm-esm-vs-cjs

[![Build][badge-build-image]][badge-build-url]

Data on the share of ESM vs CJS on the public npm registry.

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Data](#data)
* [Install](#install)
* [Use](#use)
  * [`script/crawl.js`](#scriptcrawljs)
  * [`script/analyze.js`](#scriptanalyzejs)
* [Compatibility](#compatibility)
* [Security](#security)
* [Related](#related)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This repository contains (historical) data on
[high-impact][github-npm-high-impact] (popular)
packages and what kind of code they expose:

* ESM —
  such as `type: 'module'` in `package.json`
* dual —
  such as both `import` and `require` conditions in an export map
* faux ESM —
  a `module` field in `package.json`,
  supported by some old bundlers
* CJS —
  anything else (except for `@types/*`)

## When should I use this?

Use this data for rough insights on how the shift to ESM is progressing.
The data isn’t perfect though.

## Data

[`index.svg`][file-svg]:

![][file-svg]

[`index.csv`][file-csv]:

```text
date,total,esm,dual,faux,cjs
2021-08-24,5617,341,95,832,4349
2021-11-09,5647,411,119,809,4308
2022-08-01,5734,496,207,791,4240
2022-11-04,5747,518,216,785,4228
2023-05-29,6240,630,417,783,4410
2023-11-22,6818,734,510,881,4693
2024-05-27,7042,819,736,826,4661
2024-11-27,8087,942,1152,843,5150
2025-06-05,8677,995,1573,859,5250
2025-12-04,14159,1779,2947,1522,7911
2026-06-08,16231,2590,3574,1689,8378
```

> 👉 **Note**:
> the crawl of `2025-12-04` moves to `ecosyste.ms` from `libraries.io` and
> npm itself,
> which gives a larger list of popular packages,
> particularly more packages that are depended on a lot.

> 👉 **Note**:
> the crawl of `2024-05-27` adjusts several packages that were
> previously classified incorrectly as dual.

> 👉 **Note**:
> crawls from before `2022-11-04` use the list of popular packages
> on the date of `2022-11-04`,
> as I had the results of all packages,
> but not which of them were popular back then.
> Later dates use a list of what’s popular on that date.

> 👉 **Note**:
> not all of these packages are popular.
> There are some false positives,
> because download counts can be gamed,
> and because `libraries.io` sometimes thinks that a fork of webpack or so
> is actually webpack.

> 👉 **Note**:
> while `@types/*` packages are filtered out in the above counts,
> it is likely that there are other packages included that aren’t really
> code,
> particularly in the CJS category (as that’s the default).

## Install

This repository is not published to npm.
To crawl or analyze yourself,
clone it and install its dependencies with [npm][npmjs-install]:

```sh
git clone https://github.com/wooorm/npm-esm-vs-cjs.git
cd npm-esm-vs-cjs
npm install
```

## Use

This repository includes scripts to crawl npm and analyze the results.

### `script/crawl.js`

[`script/crawl.js`][file-script-crawl] analyzes the `package.json` files of
the `latest` releases of [high-impact][github-npm-high-impact] npm packages
and writes the results to `data/yyyy-mm-dd.json`.
It finishes in about 15 minutes.
You should likely first contribute to `npm-high-impact` though!

You need an npm token in an `NPM_TOKEN` environment variable,
or in a `.env` file:

```sh
NPM_TOKEN=xxx node script/crawl.js
```

### `script/analyze.js`

[`script/analyze.js`][file-script-analyze] analyzes the files in `data/` and
generates [`index.svg`][file-svg] and [`index.csv`][file-csv] from them:

```sh
node script/analyze.js
```

After running it,
please copy/paste the new `index.csv` into this readme above.

## Compatibility

The scripts are compatible with maintained versions of Node.js.
They currently need Node.js 22.22.2+,
24.15.0+,
or 26+.

## Security

The crawl script sends your npm token to the npm registry.
Do not commit your `.env` file.

## Related

* [`wooorm/npm-high-impact`][github-npm-high-impact]
  — the high-impact (popular) packages of npm

## Contribute

Yes please!
See [How to Contribute to Open Source][opensource-guide-contribute].

## License

[MIT][file-license] © [Titus Wormer][wooorm]

<!-- Definitions -->

[badge-build-image]: https://github.com/wooorm/npm-esm-vs-cjs/workflows/main/badge.svg

[badge-build-url]: https://github.com/wooorm/npm-esm-vs-cjs/actions

[file-csv]: index.csv

[file-license]: license

[file-script-analyze]: script/analyze.js

[file-script-crawl]: script/crawl.js

[file-svg]: index.svg

[github-npm-high-impact]: https://github.com/wooorm/npm-high-impact

[npmjs-install]: https://docs.npmjs.com/cli/install

[opensource-guide-contribute]: https://opensource.guide/how-to-contribute/

[wooorm]: https://wooorm.com
