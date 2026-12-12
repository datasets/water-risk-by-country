25 countries, from Saudi Arabia to India and Belgium, face extremely high water stress: in their typical river basin, demand takes more than 80% of the renewable supply. Water stress, drought and flood risk scores for about 165 countries, with water-stress projections to 2080, from the World Resources Institute.

## Coverage and sources

WRI's Aqueduct 4.0 country rankings, released August 2023, as two CSVs. The baseline table contains 192 country/territory codes: 189 have water-stress and drought rows, and 188 have riverine-flood rows. Nonmissing scores cover 164, 138 and 164 countries respectively. Scores run from 0 to 5, with WRI's categories and published ranks. Water stress and drought offer total-demand weighting, four sectoral demand weights (domestic, industrial, irrigation, livestock), and an unweighted option; riverine flood risk uses population weighting. Projected water stress covers 164 countries in 2030, 2050 and 2080 under WRI's optimistic, business-as-usual and pessimistic scenarios. Source: World Resources Institute (WRI), Aqueduct.

This is a frozen snapshot of Aqueduct 4.0 (WRI's workbook dated 5 July 2023, downloaded on 29 November 2026). WRI's open data portal lists its update frequency as "not planned".

## What stands out

25 of the 164 countries with a water-stress score are in WRI's "extremely high" band for baseline water stress (a score of 4 to 5, the band for water demand above 80% of the available renewable supply), with sub-basin scores weighted by total water demand. Sixteen of the 25 are in the Middle East and North Africa (World Bank regions), but the list also includes India, Chile, South Africa, Belgium and Greece. Under WRI's business-as-usual scenario the count rises to 29 in 2050 (Algeria, Andorra, Morocco and Spain join; none of the 25 leaves) and to 35 in 2080.

A country score is an average over the country's sub-basins, weighted by where water is used; it is not a country-wide ratio of demand to supply, and parts of a country can be far above or below its score.

## Data

### data/baseline.csv

One row per country, indicator and weight (2,456 rows, 192 codes).

- `country_code`, `country`: ISO 3166-1 alpha-3 code and name, from GADM 3.6 (the boundaries WRI used).
- `un_region`, `wb_region`: UN region and World Bank region, as given by WRI.
- `indicator`:
  - `water_stress`: Aqueduct 4.0 modelled baseline water stress, targeting 2019 using 1979–2019 inputs. WRI: "Baseline water stress measures the ratio of total water demand to available renewable surface and groundwater supplies. Water demand includes domestic, industrial, irrigation, and livestock consumptive and nonconsumptive uses." Category labels: `Low (<10%)`, `Low - Medium (10-20%)`, `Medium - High (20-40%)`, `High (40-80%)`, `Extremely High (>80%)`.
  - `drought_risk`: Aqueduct 3.0 drought risk (2000-2014), combining drought hazard, exposure and vulnerability (Carrão et al. 2016), raw value 0 to 1. Categories: Low (0.0-0.2), Low - Medium, Medium, Medium - High, High (0.8-1.0). The top drought category is "High", not "Extremely High".
  - `riverine_flood_risk`: Aqueduct 3.0 riverine flood risk, based on the expected population share affected by river flooding in an average year, accounting for flood protection. The technical note identifies a 2010 baseline and 2016 flood-protection inputs. Workbook category labels are preserved unchanged, from `Low (0 to 2 in 1,000)` to `Extremely High (more than 1 in 100)`. Their intermediate thresholds differ from the riverine-flood table on page 20 of WRI's technical note; the archived sources do not resolve this discrepancy.
- `weight`: what the sub-basin scores were weighted by when averaging to the country. `total` (gross water demand of all sectors), `domestic`, `industrial`, `irrigation` or `livestock` (one sector's gross demand; irrigation is the agriculture view), `none` (unweighted) or `population` (riverine flood risk only). Water stress and drought risk have five demand weights plus an unweighted option; flood risk has only `population`.
- `score`: WRI's score, 0 to 5.
- `category`: WRI's category, 0 to 4 (score bands 0-1, 1-2, 2-3, 3-4, 4-5).
- `label`: WRI's label for the category, with the raw range it stands for.
- `rank`: WRI's published rank for that indicator and weight, with lower ranks indicating greater severity. Some ranks are fractional, identical published scores can have different ranks, and numbering can have gaps. Ranks are preserved unchanged for rows with data.

`score`, `category`, `label` and `rank` are empty where WRI has no data.

### data/future-water-stress.csv

One row per country, projection year, scenario and weight (8,856 rows, 164 countries). Water stress only: WRI's country rankings give no country-level projections for the other indicators.

- `country_code`, `country`: as above.
- `year`: 2030, 2050 or 2080, each the centre of a 30-year period (2015-2045, 2035-2065, 2065-2095).
- `scenario`: `optimistic` (SSP1 RCP2.6), `business_as_usual` (SSP3 RCP7.0) or `pessimistic` (SSP5 RCP8.5), WRI's names.
- `weight`: `total`, `domestic`, `industrial`, `irrigation`, `livestock` or `none`, with projected demand.
- `score`, `category`, `label`, `rank`: as above, with the water-stress categories.

## Coverage and caveats

- **Only the indicators WRI ranks by country.** WRI's catchment-level Aqueduct 4.0 data has 13 baseline indicators (including water depletion, interannual and seasonal variability, groundwater decline and coastal flood risk), but its country rankings cover only water stress, drought risk and riverine flood risk. This dataset keeps WRI's own country aggregation and does not re-aggregate the other indicators.
- **Drought and flood risk are older.** WRI's data dictionary lists drought risk and riverine flood risk as last updated in Aqueduct 3.0 (2019); water stress and the projections are Aqueduct 4.0.
- **No data.** 25 places, mostly small islands (Malta, Singapore, Fiji, the Bahamas and others), have neither water-stress nor drought scores in WRI's workbook; the archived sources do not explain every omission. 51 countries have no drought-risk score, and WRI left four more single rows blank (Iceland and Equatorial Guinea irrigation-weighted, Somalia and Madagascar industry-weighted). These rows are kept, with empty values, and the 25 have no projections. WRI publishes ranks for some no-data rows; those are dropped.
- **Missing rows.** WRI gives no riverine flood risk row for Cape Verde, Mauritius, Tonga and Samoa. Kiribati, Monaco and the Marshall Islands appear only as a no-data flood-risk row, with no name in WRI's workbook; the names here are filled in from GADM.
- **Two names repaired.** "Côte d'Ivoire" and "São Tomé and Príncipe" were stored double-encoded in the workbook ("CÃ´te d'Ivoire", "SÃ£o TomÃ©..."); they are decoded here.
- **Ranks have gaps.** For total-weighted baseline water stress, six countries share published rank 4.5, the next rank is 9, and ranks 17 and 28 are absent. The archived sources do not explain these gaps. Sort by `score` to construct a ranking of the rows here.
- **Arid areas.** At sub-basin level WRI gives "arid and low water use" areas a water-stress score of 5. They are folded into the country averages, so a high country score can reflect arid land with little water use as well as heavy demand on limited supply.
- **WRI's cautions.** From the workbook: "Aqueduct risk indicators cannot be measured directly and therefore have not been validated"; "Aqueduct does not model interbasin transfers"; projected livestock demand is held at 2014 levels and crop extents are held constant after 2050. WRI also warns that comparisons with earlier Aqueduct versions "should be performed with caution".
- **Scores are not recomputed.** Every score, category, label and rank is WRI's; the build only renames codes to words (for example `bws` to `water_stress`, `Irr` to `irrigation`, `bau` to `business_as_usual`) and checks that each score falls in its category's band.

## Source and licence

Source: World Resources Institute, Aqueduct 4.0 Current and Future Country Rankings, https://www.wri.org/data/aqueduct-40-country-rankings (file `aqueduct-4-0-country-rankings.zip`, also listed on WRI's open data portal, datasets.wri.org). Method: Kuzma, S., M.F.P. Bierkens, S. Lakshman, T. Luo, L. Saccoccia, E. H. Sutanudjaja, and R. Van Beek. 2023. "Aqueduct 4.0: Updated decision-relevant global water risk indicators." Technical Note. Washington, DC: World Resources Institute. https://doi.org/10.46830/writn.23.00061. Column definitions: WRI's data dictionary, https://github.com/wri/Aqueduct40/blob/master/data_dictionary_country-rankings.md. `scripts/fetch.mjs` downloads the files (listed with checksums in `archive/PROVENANCE.md`) and `scripts/build.mjs` rebuilds the CSVs.

Licence: Creative Commons Attribution 4.0 International (CC BY 4.0). WRI's data dictionary says: "This dataset is licensed in accordance with the terms of a creative commons license (CC BY 4.0)." WRI's open data portal lists the dataset as Creative Commons Attribution, and WRI's Open Data Commitment says it has "adopted the Creative Commons Attribution 4.0 International License as our standard license for publications and data". Please cite WRI and the technical note above. This dataset is a reformatting of WRI's tables and is not a WRI product.
