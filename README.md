# cloud-itonami-assoc-9411-egy-fei

Industry rule/history catalog for the **Federation of Egyptian
Industries** (FEI, اتحاد الصناعات المصرية) — the TWENTY-FIFTH entry
aligned to **ISIC 9411** (activities of business, employers, and
professional membership organizations), alongside
[`-9411-sau-fsc`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-sau-fsc)
(Saudi Arabia),
[`-9411-aut-wko`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-aut-wko)
(Austria),
[`-9411-irl-ibec`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-irl-ibec)
(Ireland),
[`-9411-nzl-businessnz`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nzl-businessnz)
(New Zealand),
[`-9411-cze-spcr`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-cze-spcr)
(Czech Republic),
[`-9411-ind-cii`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ind-cii)
(India),
[`-9411-zaf-busa`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-zaf-busa)
(South Africa),
[`-9411-bra-cni`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-bra-cni)
(Brazil),
[`-9411-ken-kam`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ken-kam)
(Kenya),
[`-9411-can-chamber`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-can-chamber)
(Canada),
[`-9411-mex-coparmex`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-mex-coparmex)
(Mexico),
[`-9411-ita-confindustria`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ita-confindustria)
(Italy),
[`-9411-nld-vnoncw`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nld-vnoncw)
(Netherlands),
[`-9411-kor-kcci`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-kor-kcci)
(South Korea),
[`-9411-arg-uia`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-arg-uia)
(Argentina),
[`-9411-bel-feb`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-bel-feb)
(Belgium),
[`-9411-dnk-di`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-dnk-di)
(Denmark),
[`-9411-swe-sn`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-swe-sn)
(Sweden),
[`-9411-fin-ek`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-fin-ek)
(Finland),
[`-9411-tha-fti`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-tha-fti)
(Thailand),
[`-9411-chl-sofofa`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-chl-sofofa)
(Chile),
[`-9411-col-andi`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-col-andi)
(Colombia),
[`-9411-cri-uccaep`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-cri-uccaep)
(Costa Rica), and
[`-9411-ecu-cip`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ecu-cip)
(Ecuador). Part of the
[`cloud-itonami`](https://github.com/cloud-itonami) compliance-fact
family (ADR-2607141700, `cloud-itonami-compliance-fact-federation`,
in `com-junkawasaki/root`).

## Sourcing note

This repo fills Egypt's previously-open association-axis gap (one of
the 3-country gap list recorded at tick 159). Egypt now has real,
individually verified facts across all three axes: country
([`cloud-itonami-iso3166-egy`](https://github.com/cloud-itonami/cloud-itonami-iso3166-egy)),
municipality
([`cloud-itonami-municipality-egy-cairo`](https://github.com/cloud-itonami/cloud-itonami-municipality-egy-cairo)),
and association (this repo).

`fei.org.eg`'s own site, directly read, confirms the founding idea
originated in 1915. Both catalog entries here were directly
WebFetch-verified against `ar.wikipedia.org`'s own article, which
distinguishes the 1922 formal founding (as "League of Industries in
Egypt") from the 1947 legal re-establishment under FEI's current
name via Law No. 73 of 1947. No dedicated Wikidata entry exists for
FEI itself (only a specific internal office, Q131883883, unrelated
to the founding date) — noted transparently as a genuine data gap.

The other 9 entries cite `fei.org.eg` itself, labelled
`:official-fei-org-eg`: the attachments FEI's own
[laws page](https://fei.org.eg/en/laws) files under "FEI & chambers"
(Law No. 70 of 2019 organizing FEI and the industrial chambers, Law
No. 21 of 1958 on regulating and encouraging industry and its 2017
amendment, the chamber decisions of 1967, 2015 and 2024, and the
2025/2029 appointment decision), its
[LAW5 page](https://fei.org.eg/en/law5/intro) (the Law 5/2015
local-product preference certificates FEI issues), and its
[Who we are](https://fei.org.eg/en/aboutus) page (21 member chambers,
over 104,000 enterprises — a time-varying self-description). Every URL
was fetched (HTTP 2xx) on 2026-09-24. Personal names that appear in
the attachments are not persisted.

## Scope

A **read-only reference/archive** catalog — not an Advisor⊣Governor
actuation actor. It proposes or executes nothing on FEI's behalf.

Coverage is reported honestly (see `association.facts/coverage`): an
association not in `catalog` has **no spec-basis**, full stop — never
fabricate one.

## Data

- `src/association/facts.kotoba` — the catalog, source of truth.
- `src/association_facts.kotoba` — the same catalog as a Kotoba
  module (generated from `data/datascript-tx.edn`); the parity test
  compares every field of every entry.
- `schema/association-rule.edn` — DataScript schema.
- `data/datascript-tx.edn` — derived DataScript tx-data (query this
  alongside other `cloud-itonami`/`etzhayyim` compliance-fact sources via
  `com-junkawasaki/root`'s `scripts/compliance-fact-query.cljs`).

## License

AGPL-3.0-or-later (matches the `cloud-itonami-iso3166-*` /
`-municipality-*` / `-assoc-*` / `-lei-*` convention). Policy text
itself remains FEI's; this repo stores only citation metadata
(id/title/url/dates), not full text.
