# Fact check: water-risk-by-country

Claim (README "What stands out"): 25 of the 164 countries with a water-stress score are in WRI's "extremely high" band (category 4, score 4-5) for baseline water stress weighted by total demand. 16 of the 25 are in the World Bank's Middle East and North Africa region; the list includes India, Chile, South Africa, Belgium and Greece. Under business as usual the count is 29 in 2050 (Algeria, Andorra, Morocco, Spain join; none of the 25 leaves) and 35 in 2080.

Also in README: baseline.csv 2,456 rows, 192 codes (189 with a water-stress row, 25 of them no data); future-water-stress.csv 8,856 rows, 164 countries; 51 countries with no drought-risk score (total weight).

Recompute (run in the dataset root):

```sh
node -e 'const fs=require("fs");const rd=f=>{const[h,...L]=fs.readFileSync(f,"utf8").trim().split("\n");const H=h.split(",");return L.map(l=>{const v=[];let c="",q=false;for(const ch of l){if(ch==="\""){q=!q;continue}if(ch===","&&!q){v.push(c);c="";continue}c+=ch}v.push(c);return Object.fromEntries(H.map((k,i)=>[k,v[i]]))})};const B=rd("data/baseline.csv"),F=rd("data/future-water-stress.csv");const ws=B.filter(r=>r.indicator=="water_stress"&&r.weight=="total");const sc=ws.filter(r=>r.score!=="");const ex=sc.filter(r=>r.category=="4");const fx=(y,s)=>F.filter(r=>r.year==y&&r.scenario==s&&r.weight=="total"&&r.category=="4").map(r=>r.country);const exn=ex.map(r=>r.country);const b50=fx("2050","business_as_usual");const reg={};for(const r of ex)reg[r.wb_region]=(reg[r.wb_region]||0)+1;console.log({baseline_rows:B.length,baseline_codes:new Set(B.map(r=>r.country_code)).size,water_stress_rows:ws.length,water_stress_scored:sc.length,extremely_high:ex.length,regions:reg,includes:["India","Chile","South Africa","Belgium","Greece"].filter(c=>exn.includes(c)),bau2050:b50.length,join2050:b50.filter(c=>!exn.includes(c)),leave2050:exn.filter(c=>!b50.includes(c)),bau2080:fx("2080","business_as_usual").length,future_rows:F.length,future_countries:new Set(F.map(r=>r.country_code)).size,drought_total_nodata:B.filter(r=>r.indicator=="drought_risk"&&r.weight=="total"&&r.score==="").length,list:exn.join(", ")})'
```

Output:

```
{
  baseline_rows: 2456,
  baseline_codes: 192,
  water_stress_rows: 189,
  water_stress_scored: 164,
  extremely_high: 25,
  regions: {
    'Middle East & North Africa': 16,
    'Europe & Central Asia': 4,
    'Sub-Saharan Africa': 3,
    'Latin America & Caribbean': 1,
    'South Asia': 1
  },
  includes: [ 'India', 'Chile', 'South Africa', 'Belgium', 'Greece' ],
  bau2050: 29,
  join2050: [ 'Andorra', 'Algeria', 'Spain', 'Morocco' ],
  leave2050: [],
  bau2080: 35,
  future_rows: 8856,
  future_countries: 164,
  drought_total_nodata: 51,
  list: 'United Arab Emirates, Belgium, Bahrain, Botswana, Chile, Cyprus, Egypt, Greece, India, Iran, Iraq, Israel, Jordan, Kuwait, Lebanon, Libya, Namibia, Oman, Qatar, Saudi Arabia, San Marino, Syria, Tunisia, Yemen, South Africa'
}
```

Things to check against the source: the workbook in `archive/source/aqueduct-4-0-country-rankings.zip`, sheet `country_baseline`, rows with `indicator_name` = `bws`, `weight` = `Tot`, `cat` = 4 (25 rows); sheet `country_future`, `weight` = `Tot`, `scenario` = `bau`, `cat` = 4 for `year` 2050 (29) and 2080 (35). The ">80%" band definition is in the technical note (`archive/source/aqueduct-40-technical-note.pdf`, "Baseline water stress", risk-category table). Licence quote: `archive/pages/data_dictionary_country-rankings.md`, line 3, and https://github.com/wri/Aqueduct40/blob/master/data_dictionary_country-rankings.md.
