# Corporate Client 360 for Dynamics 365 Sales

A one-screen **Corporate Client 360** for relationship managers, built on the standard Dynamics 365 **Account** table. It installs on top of a vanilla Dynamics 365 Sales (Dataverse) environment and ships with demo data for **ADNOC**.

The view covers identity, wallet and exposure, credit facilities, deposits, lender positions, borrower hierarchy, deals, cross-sell, news, notifications and the coverage team.

![Corporate Client 360 for ADNOC](docs/client360-overview.png)

*The Client 360 tab for the seeded ADNOC account.*

## What is in the solution

`FSICorporateClient360` (publisher prefix `fsi_`, version 1.0.0.0)

| Component | Details |
|---|---|
| Account columns | ~75 `fsi_*` columns on `account` (ratings, exposure, limits, utilisation, RAROC, KYC/AML, wallet share and more) |
| Tables | `fsi_facility`, `fsi_deposit`, `fsi_lenderposition`, `fsi_crosssellproduct`, `fsi_authorisedcaller`, `fsi_coverageteammember`, `fsi_deal`, `fsi_newsitem`, `fsi_notification`, `fsi_borrowerentity` (self-referencing hierarchy), `fsi_debtinstrument`, all related to `account` through `fsi_account` |
| PCF control | `FSI.FabClient360` (source in `pcf/`), bound to the memo column `fsi_customer360view` |
| Form | **FSI Client 360** main form on Account (`ce43368d-d057-499d-a0b3-e7fbbc331941`): a *Client 360* tab with the PCF control and a *Demo Data* tab |
| Web resource | `fsi_/client360/adnocdemodata.html`, a loader that seeds and removes the ADNOC demo data |

## Install

1. Download `FSICorporateClient360_unmanaged.zip` (or `_managed.zip`) from [Releases](../../releases) or `solutions/`.
2. In [make.powerapps.com](https://make.powerapps.com), choose **Solutions → Import solution** and import the zip. With the CLI: `pac solution import --path solutions/FSICorporateClient360_unmanaged.zip`.
3. Open any Account, switch to the **FSI Client 360** form (form selector, top-left) and open the **Demo Data** tab.
4. Click **Load / refresh ADNOC demo data**. It creates the ADNOC account and about 70 related records, then **Open ADNOC Client 360** shows the finished view.

The loader is idempotent and only touches the account with `fsi_supercif = CIF-ADNOC-77432`. **Remove demo data** deletes that account and its child records. Dates in the seed are relative to the day you load it.

To use your own accounts, open them on the **FSI Client 360** form. Add records to the `fsi_*` tables with `fsi_account` pointing at the account and the view will pick them up. Seed source: `webresources/adnoc-seed.json`.

## Requirements

* Dynamics 365 Sales or any Dataverse environment with the standard `account` table.
* The user needs create/read/delete on the `fsi_*` tables to run the loader.
* No other solution is required. The previous Wallet Share tab (which depended on a separate partner web resource) is replaced by the Demo Data tab.

## Repository layout

```
solutions/     importable solution zips (unmanaged + managed)
src/solution/  unpacked solution (pac solution unpack), for diffs and PRs
pcf/           FabClient360 PCF source (TypeScript)
webresources/  demo data loader and seed JSON
```

## Build from source

```bash
cd pcf/FabClient360 && npm install && npm run build   # produces out/controls/FabClient360/bundle.js
pac solution pack --zipfile solutions/FSICorporateClient360_unmanaged.zip --folder src/solution --packagetype Unmanaged
```

Replace `src/solution/Controls/fsi_FSI.FabClient360/*` with the PCF build output before packing a new control version.

## Notes

* The `fsi_` prefix is shared with other FSI accelerators. Do not import into an environment that already has a different `fsi_deal`, `fsi_facility` or similar table.
* All data in the seed is fictional demo data. Company names, ratings and amounts are illustrative and not sourced from ADNOC or any bank.
* Tested: import into a fresh Dynamics 365 Sales sandbox, loader create, re-run and remove, and the control's Web API queries.
