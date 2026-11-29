# Provenance

Retrieved 2026-11-29 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`, 1.5 seconds between requests. The same list is in `archive/sources.json`.

## Data file

`source/aqueduct-4-0-country-rankings.zip` is the keyless download linked from WRI's data page (https://www.wri.org/data/aqueduct-40-country-rankings) and listed on WRI's open data portal (as `https://aqueduct.wridata.org/Aqueduct40/aqueduct-4-0-country-rankings.zip`). It holds one workbook, `Aqueduct40_rankings_download_Y2023M07D05.xlsx` (dated 5 July 2023), with sheets `Read Me`, `country_baseline`, `country_future`, `province_baseline` and `province_future`. `scripts/build.mjs` reads the two country sheets straight from the zip; the province sheets are not used.

`source/aqueduct-40-technical-note.pdf` is the method (Kuzma et al. 2023, doi.org/10.46830/writn.23.00061), source of the indicator definitions, categories and scenarios quoted in the README.

## Terms read before downloading

- WRI's General Terms of Use (`pages/wri-general-terms-of-use.html`) cover the website and forbid crawling, scraping and mirroring the site "unless expressly granted through a license agreement with WRI", and say that particular content may carry "additional permitted uses". The data here is published under such a licence (below). The fetch downloads seven named files, one at a time; it does not crawl the site.
- WRI's Open Data Commitment (`pages/wri-open-data-commitment.html`), quoted verbatim: "We have adopted the Creative Commons Attribution 4.0 International License as our standard license for publications and data, and the MIT License as our standard license for source code."

## Licence

From WRI's Aqueduct 4.0 country rankings data dictionary, https://github.com/wri/Aqueduct40/blob/master/data_dictionary_country-rankings.md (`pages/data_dictionary_country-rankings.md`, linked from the workbook's Read Me sheet), quoted verbatim:

> This dataset is licensed in accordance with the terms of a creative commons license (CC BY 4.0).

WRI's open data portal record for the dataset (`pages/datasets-wri-org-package.json`) gives `"license_id": "cc-by"`, `"license_title": "Creative Commons Attribution"`, `"isopen": true`. WRI's data page (`pages/wri-aqueduct-40-country-rankings.html`) shows "License: Creative Commons". The technical note says: "Copyright 2023 World Resources Institute. This work is licensed under the Creative Commons Attribution 4.0 International License."

Licence id used: `CC-BY-4.0`. Attribution: World Resources Institute, Aqueduct 4.0, citing Kuzma et al. 2023 (full citation in the README). The CSVs are a reformatting and are not a WRI product.

## Redactions

The archived WRI HTML pages had per-page Drupal tokens (`data-contextual-token`, `permissionsHash`) replaced with `REDACTED`, and the portal record had its maintainer email fields emptied. Nothing else is changed; checksums below are of the archived (redacted) files.

## Files

| File | URL | Bytes | sha256 |
|---|---|---|---|
| `source/aqueduct-4-0-country-rankings.zip` | https://files.wri.org/aqueduct/aqueduct-4-0-country-rankings.zip | 12,790,153 | `97d50c4b5ba144523f90a06b95369431d54e0f846b9296b11880ed4d4dbc4ba5` |
| `source/aqueduct-40-technical-note.pdf` | https://files.wri.org/d8/s3fs-public/2023-08/aqueduct-40-technical-note.pdf | 4,746,842 | `bb55ea20f39c4272dea87b1089725900ffbf45673709c18cb0dab8d361a97ae5` |
| `pages/wri-aqueduct-40-country-rankings.html` | https://www.wri.org/data/aqueduct-40-country-rankings | 98,946 | `5dd210c6d5d8f2cb315be067ddf52039734941aa21ab783f0c55cce33e35f3a6` |
| `pages/datasets-wri-org-package.json` | https://datasets.wri.org/api/3/action/package_show?id=aqueduct-40-current-and-future-country-rankings | 7,274 | `0a4b88e6214213368601fa0342891e638037e5c53b9d277f15effc9c3c3b98d9` |
| `pages/data_dictionary_country-rankings.md` | https://raw.githubusercontent.com/wri/Aqueduct40/master/data_dictionary_country-rankings.md | 11,469 | `80cff69782f300a4f9ad1275aa013f1231f1d10c8e8e6f062b9d6f5835285669` |
| `pages/wri-open-data-commitment.html` | https://www.wri.org/data/open-data-commitment | 73,526 | `827e81ee0daeb849ad9809c3030ad1403bc6a7e26e3343471d64f154da40d54e` |
| `pages/wri-general-terms-of-use.html` | https://www.wri.org/about/legal/general-terms-use | 149,746 | `40752e8076891fdc0e7a6f8f7cc186689d115a58f7349e760a02a743e315ba17` |
