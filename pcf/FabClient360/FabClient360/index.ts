import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { TEMPLATE_HTML } from "./template";

type WebApi = ComponentFramework.WebApi;
type Rec = Record<string, any>;

const fmtMoney = (v: any, ccy = "AED"): string => {
  if (v == null || isNaN(+v)) return "—";
  const n = +v;
  if (Math.abs(n) >= 1e9) return `${ccy} ${(n/1e9).toFixed(n/1e9>=10?1:2)}B`;
  if (Math.abs(n) >= 1e6) return `${ccy} ${(n/1e6).toFixed(n/1e6>=100?0:0)}M`;
  if (Math.abs(n) >= 1e3) return `${ccy} ${(n/1e3).toFixed(0)}K`;
  return `${ccy} ${n.toFixed(0)}`;
};
const fmtMoneyShort = (v: any): string => {
  if (v == null || isNaN(+v)) return "—";
  const n = +v;
  if (Math.abs(n) >= 1e9) return (n/1e9).toFixed(n/1e9>=10?1:2);
  if (Math.abs(n) >= 1e6) return (n/1e6).toFixed(0);
  return n.toFixed(0);
};
const fmtPct = (v: any, digits = 1): string => v == null || isNaN(+v) ? "—" : (+v).toFixed(digits) + "%";
const esc = (s: any): string => s == null ? "" : String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const initials = (s: string): string => {
  const parts = (s || "").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "—";
};

export class FabClient360 implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private container!: HTMLDivElement;
  private iframe!: HTMLIFrameElement;
  private loader!: HTMLDivElement;
  private context!: ComponentFramework.Context<IInputs>;
  private lastId: string | null = null;

  public init(
    context: ComponentFramework.Context<IInputs>,
    _notify: () => void,
    _state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    this.context = context;
    this.container = container;
    this.container.style.cssText = "width:100%;height:100%;min-height:1200px;background:#F4F5F7;position:relative;";
    this.iframe = document.createElement("iframe");
    this.iframe.style.cssText = "width:100%;height:1700px;border:0;display:block;background:#F4F5F7;visibility:hidden;opacity:0;transition:opacity .25s ease;";
    this.iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
    this.iframe.srcdoc = TEMPLATE_HTML;
    this.container.appendChild(this.iframe);
    this.loader = document.createElement("div");
    this.loader.innerHTML = `
      <style>@keyframes fsi-spin{to{transform:rotate(360deg)}}</style>
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <div style="width:44px;height:44px;border:4px solid #E2E5EA;border-top-color:#0B5FFF;border-radius:50%;animation:fsi-spin .9s linear infinite;"></div>
        <div style="font:500 13px -apple-system,Segoe UI,sans-serif;color:#5A6473;letter-spacing:.3px;">Loading Customer 360…</div>
      </div>`;
    this.loader.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#F4F5F7;z-index:10;transition:opacity .25s ease;";
    this.container.appendChild(this.loader);
    void this.loadAndApply();
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    this.context = context;
    const id = this.getAccountId();
    if (id && id !== this.lastId) {
      this.showLoader();
      void this.loadAndApply();
    }
  }

  private showLoader(): void {
    if (!this.loader) return;
    this.loader.style.opacity = "1";
    this.loader.style.display = "flex";
    this.iframe.style.visibility = "hidden";
    this.iframe.style.opacity = "0";
  }

  private hideLoader(): void {
    if (!this.loader) return;
    this.iframe.style.visibility = "visible";
    this.iframe.style.opacity = "1";
    this.loader.style.opacity = "0";
    window.setTimeout(() => { if (this.loader) this.loader.style.display = "none"; }, 260);
  }

  public getOutputs(): IOutputs { return {}; }
  public destroy(): void { /* noop */ }

  private getAccountId(): string | null {
    try {
      const c: any = this.context as any;
      const id =
        c.page?.entityId ||
        c.mode?.contextInfo?.entityId ||
        c._customControlProperties?.descriptor?.Parameters?.EntityId;
      return id ? String(id).replace(/[{}]/g, "") : null;
    } catch { return null; }
  }

  private async loadAndApply(): Promise<void> {
    const id = this.getAccountId();
    if (!id) return;
    this.lastId = id;
    const api = this.context.webAPI as WebApi;

    const accCols = [
      "name","fsi_supercif","fsi_subsector_label","fsi_industry_label","fsi_hq_location","fsi_founded_year","fsi_one_liner",
      "fsi_total_fab_exposure","fsi_totaldeposits","fsi_total_revenue_ytd","fsi_companyturnover","fsi_companyprofit",
      "fsi_raroc_pct","fsi_wallet_share_pct","fsi_sol_headroom_pct","fsi_cash_and_equivalents","fsi_net_profit_fy",
      "fsi_ebitda_ytd","fsi_net_debt","fsi_operating_cash_flow","fsi_totallimit","fsi_totalutilization",
      "fsi_totalfundedutilization","fsi_totalnonfundedutilization","fsi_availablelimit","fsi_banksytdrevenue",
      "fsi_external_rating","fsi_internal_rating","fsi_riskrating","fsi_dpd_days","fsi_clientsince",
      "fsi_clientgroup","fsi_clientsegment","fsi_arabic_name","fsi_news_ticker_json",
      
    ].join(",");

    const safe = async <T,>(p: Promise<T>, fb: T): Promise<T> => { try { return await p; } catch { return fb; } };
    const empty = { entities: [] as Rec[], nextLink: undefined as any } as unknown as ComponentFramework.WebApi.RetrieveMultipleResponse;
    const acc = await safe(api.retrieveRecord("account", id) as Promise<Rec>, {} as Rec);
    const filter = `?$filter=_fsi_account_value eq ${id}&$top=50`;
    const facilities = (await safe(api.retrieveMultipleRecords("fsi_facility", filter), empty)).entities as Rec[];
    const deposits   = (await safe(api.retrieveMultipleRecords("fsi_deposit", filter),   empty)).entities as Rec[];
    const news       = (await safe(api.retrieveMultipleRecords("fsi_newsitem", filter+"&$orderby=fsi_published_date desc"), empty)).entities as Rec[];
    const callers    = (await safe(api.retrieveMultipleRecords("fsi_authorisedcaller", filter), empty)).entities as Rec[];
    const coverage   = (await safe(api.retrieveMultipleRecords("fsi_coverageteammember", filter), empty)).entities as Rec[];
    const lenders    = (await safe(api.retrieveMultipleRecords("fsi_lenderposition", filter), empty)).entities as Rec[];
    const xsells     = (await safe(api.retrieveMultipleRecords("fsi_crosssellproduct", filter), empty)).entities as Rec[];
    const notifs     = (await safe(api.retrieveMultipleRecords("fsi_notification", filter+"&$orderby=fsi_notification_date desc"), empty)).entities as Rec[];
    const deals      = (await safe(api.retrieveMultipleRecords("fsi_deal", filter+"&$orderby=fsi_is_top_deal desc,fsi_deal_size desc"), empty)).entities as Rec[];
    const borrowers  = (await safe(api.retrieveMultipleRecords("fsi_borrowerentity", filter), empty)).entities as Rec[];

    this.apply({ acc, facilities, deposits, news, callers, coverage, lenders, xsells, notifs, deals, borrowers });
  }

  private apply(d: { acc: Rec; facilities: Rec[]; deposits: Rec[]; news: Rec[]; callers: Rec[]; coverage: Rec[]; lenders: Rec[]; xsells: Rec[]; notifs: Rec[]; deals: Rec[]; borrowers: Rec[] }): void {
    const doIt = () => { this.applyTo(d); this.hideLoader(); };
    const doc = this.iframe.contentDocument;
    if (doc && doc.readyState === "complete" && doc.body) doIt();
    else this.iframe.addEventListener("load", doIt, { once: true });
  }

  private applyTo(d: { acc: Rec; facilities: Rec[]; deposits: Rec[]; news: Rec[]; callers: Rec[]; coverage: Rec[]; lenders: Rec[]; xsells: Rec[]; notifs: Rec[]; deals: Rec[]; borrowers: Rec[] }): void {
    const doc = this.iframe.contentDocument!;
    const a = d.acc || {};
    const DASH = "—";
    const setText = (sel: string, val: any) => {
      const v = (val == null || val === "") ? DASH : String(val);
      doc.querySelectorAll(sel).forEach(el => { (el as HTMLElement).textContent = v; });
    };
    const setHTML = (sel: string, html: string) => {
      const el = doc.querySelector(sel);
      if (el) (el as HTMLElement).innerHTML = html;
    };
    const emptyState = (label: string) => `<div class="muted" style="padding:14px;text-align:center;font-size:12px;font-style:italic">${esc(label)}</div>`;

    // === HERO ===
    const name = a.name || "Account";
    setText(".hero-name", name);
    const tile = doc.querySelector(".hero-tile") as HTMLElement | null;
    if (tile) tile.textContent = (name || "•").trim()[0]?.toUpperCase() || "•";

    const subParts: string[] = [];
    const rmName = d.coverage.find(c => c.fsi_is_lead)?.fsi_name || d.coverage[0]?.fsi_name;
    if (rmName) subParts.push(`<b style="color:#fff">${esc(rmName)}</b>`);
    if (a.fsi_supercif) subParts.push(`Super CIF ${esc(a.fsi_supercif)}`);
    if (a.fsi_industry_label || a.fsi_subsector_label) subParts.push(esc(a.fsi_industry_label || a.fsi_subsector_label));
    if (a.fsi_hq_location) subParts.push(esc(a.fsi_hq_location));
    if (a.fsi_external_rating) subParts.push(esc(a.fsi_external_rating));
    if (a.fsi_companyturnover) subParts.push("Rev " + fmtMoney(a.fsi_companyturnover));
    setHTML(".hero-sub", subParts.length ? subParts.join(' <span class="sep">·</span> ') : '<span style="opacity:.5">No coverage data on file</span>');

    // Hero chips row — clear and rebuild from account data
    const heroChipsRow = doc.querySelector(".hero-sub")?.parentElement?.querySelector("div[style*='gap:5px']") as HTMLElement | null;
    if (heroChipsRow) {
      const chips: string[] = [];
      if (a.fsi_industry_label) chips.push(`<span class="hero-chip">${esc(a.fsi_industry_label)}</span>`);
      if (a.fsi_hq_location) chips.push(`<span class="hero-chip">${esc(a.fsi_hq_location)}</span>`);
      if (a.fsi_clientsegment) chips.push(`<span class="hero-chip">${esc(a.fsi_clientsegment)}</span>`);
      if (a.fsi_clientgroup) chips.push(`<span class="hero-chip" style="background:rgba(200,168,75,.22);color:#E6CE85;border-color:rgba(200,168,75,.5)">★ ${esc(a.fsi_clientgroup)}</span>`);
      heroChipsRow.innerHTML = chips.join("");
    }

    // Hero mini tiles
    const heroMinis = doc.querySelectorAll(".hero-mini");
    const miniVals = [
      { v: a.fsi_raroc_pct != null ? fmtPct(a.fsi_raroc_pct) : DASH, sub: "" },
      { v: a.fsi_sol_headroom_pct != null ? fmtPct(a.fsi_sol_headroom_pct) : DASH, sub: "" },
      { v: a.fsi_net_profit_fy != null ? fmtMoney(a.fsi_net_profit_fy) : DASH, sub: "" },
      { v: a.fsi_cash_and_equivalents != null ? fmtMoney(a.fsi_cash_and_equivalents) : DASH, sub: "" },
    ];
    heroMinis.forEach((el, i) => {
      if (!miniVals[i]) return;
      const valEl = el.querySelector(".val");
      const subEl = el.querySelector(".sub");
      if (valEl) valEl.textContent = miniVals[i].v;
      if (subEl) (subEl as HTMLElement).textContent = miniVals[i].sub;
    });

    // Hero ticker: replace with DV news or "no live updates"
    const heroTickerScroll = doc.querySelector(".hero-ticker .scroll") as HTMLElement | null;
    if (heroTickerScroll) {
      if (d.news.length) {
        const items = d.news.slice(0, 6).map(n => {
          const src = (n.fsi_source || "").toUpperCase();
          const srcCls = src.includes("BLOOM") ? "src-bbg" : src.includes("REUT") ? "src-reu" : src.includes("S&P") || src.includes("SP") ? "src-snp" : src.includes("FT") ? "src-ft" : "src-adx";
          return `<span><span class="src ${srcCls}">${esc(src || "NEWS")}</span>${esc(n.fsi_headline || n.fsi_name || "")}</span>`;
        });
        // Duplicate for seamless scroll
        heroTickerScroll.innerHTML = items.join("") + items.join("");
      } else {
        heroTickerScroll.innerHTML = `<span style="opacity:.6">No live market updates</span>`;
      }
    }

    // === RELATIONSHIP KPI ROW ===
    const rkpis = doc.querySelectorAll(".rkpi .big");
    const kpiHTML = (v: any, unit: string) => v == null ? `<span style="color:var(--muted)">${DASH}</span>` : `<span class="ccy">AED</span>${fmtMoneyShort(v)}<span style="font-size:18px;color:var(--muted)">${unit}</span>`;
    if (rkpis.length >= 4) {
      (rkpis[0] as HTMLElement).innerHTML = kpiHTML(a.fsi_totaldeposits, "B");
      (rkpis[1] as HTMLElement).innerHTML = kpiHTML(a.fsi_totallimit, "B");
      const utilPct = a.fsi_totallimit > 0 ? (100 * (a.fsi_totalutilization || 0) / a.fsi_totallimit) : null;
      (rkpis[2] as HTMLElement).innerHTML = utilPct != null ? `${utilPct.toFixed(1)}<span style="font-size:18px;color:var(--muted)">%</span>` : `<span style="color:var(--muted)">${DASH}</span>`;
      (rkpis[3] as HTMLElement).innerHTML = kpiHTML(a.fsi_banksytdrevenue, "M");
    }

    // === FINANCIAL KPI ROW ===
    const fkpis = doc.querySelectorAll(".grid.g-4.mt-10 .card.kpi .big");
    if (fkpis.length >= 4) {
      (fkpis[0] as HTMLElement).innerHTML = kpiHTML(a.fsi_companyturnover, "B");
      (fkpis[1] as HTMLElement).innerHTML = kpiHTML(a.fsi_ebitda_ytd, "B");
      (fkpis[2] as HTMLElement).innerHTML = kpiHTML(a.fsi_net_debt, "B");
      (fkpis[3] as HTMLElement).innerHTML = kpiHTML(a.fsi_operating_cash_flow, "B");
    }

    // === COMPANY SNAPSHOT ===
    const snapRows = doc.querySelectorAll(".snap-row .v");
    const snap: (string | null)[] = [
      a.fsi_industry_label || a.fsi_subsector_label || null,
      a.fsi_founded_year != null ? String(a.fsi_founded_year) : null,
      a.fsi_employees != null ? Number(a.fsi_employees).toLocaleString() : null,
      a.fsi_hq_location || null,
      a.fsi_listing || null,
      a.fsi_ceo || null,
      a.fsi_groupstructure || null,
      a.fsi_clientsince ? this.fmtClientSince(a.fsi_clientsince) : null,
    ];
    snapRows.forEach((el, i) => { (el as HTMLElement).textContent = snap[i] || DASH; });

    // === KEY INDICATORS ===
    const kirVals = doc.querySelectorAll(".kir .v");
    // Order: Relationship Score, Credit Rating, DPD, DSCR, Receivables, Leverage, ESG
    const kirSet = (i: number, v: any) => { if (kirVals[i]) (kirVals[i] as HTMLElement).textContent = (v == null || v === "") ? DASH : String(v); };
    kirSet(0, a.fsi_relationshipscore != null ? `${a.fsi_relationshipscore}/100` : null);
    kirSet(1, a.fsi_external_rating);
    kirSet(2, a.fsi_dpd_days != null ? String(a.fsi_dpd_days) : null);
    kirSet(3, a.fsi_dscr != null ? `${Number(a.fsi_dscr).toFixed(2)}×` : null);
    kirSet(4, a.fsi_receivables90dpct != null ? `${Number(a.fsi_receivables90dpct).toFixed(0)}%` : null);
    kirSet(5, a.fsi_leverageratio != null ? `${Number(a.fsi_leverageratio).toFixed(2)}×` : null);
    kirSet(6, a.fsi_esgscore || null);

    // === AUTHORISED CALLERS ===
    {
      const callerCard = this.findCardByTitle(doc, "Authorised Callers");
      if (callerCard) {
        const listDiv = callerCard.querySelector("div[style*='margin-top:8px']");
        if (listDiv) {
          listDiv.innerHTML = d.callers.length
            ? d.callers.map(c => `<div class="caller"><span class="nm">${esc(c.fsi_name)}</span><span class="ro">${esc(c.fsi_role_title || "")}</span></div>`).join("")
            : emptyState("No authorised callers on file");
        }
      }
    }

    // === COVERAGE TEAM ===
    {
      const card = this.findCardByTitle(doc, "Coverage Team");
      if (card) {
        const grid = card.querySelector("div[style*='grid-template-columns:repeat(2,1fr)']");
        if (grid) {
          if (d.coverage.length) {
            const colors = ["linear-gradient(135deg,var(--navy),var(--navy-mid))","linear-gradient(135deg,var(--gold),#004E80)","#5b6878","#5b6878","#5b6878","#5b6878"];
            grid.innerHTML = d.coverage.map((c, i) =>
              `<div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
                <div style="width:36px;height:36px;border-radius:50%;background:${colors[i%6]};color:#fff;display:grid;place-items:center;font-weight:700">${initials(c.fsi_name)}</div>
                <div><div style="font-weight:700;color:var(--navy);font-size:13px">${esc(c.fsi_name)}</div><div class="muted" style="font-size:11px">${esc(c.fsi_role_title || c["fsi_coverage_role@OData.Community.Display.V1.FormattedValue"] || "")}</div></div>
              </div>`).join("");
          } else {
            grid.innerHTML = emptyState("No coverage team assigned");
          }
        }
      }
    }

    // === FACILITIES WITH FAB ===
    {
      const card = this.findCardByTitle(doc, "Facilities with FAB");
      if (card) {
        const list = card.querySelector("div[style*='margin-top:10px']");
        const sub = card.querySelector(".section-sub");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (d.facilities.length) {
            if (sub) sub.textContent = `${d.facilities.length} active facilities`;
            const totalLimit = d.facilities.reduce((s,f)=>s+(+f.fsi_limit_amount||0),0);
            if (pill) pill.textContent = fmtMoney(totalLimit);
            list.innerHTML = d.facilities.map(f => {
              const limit = +f.fsi_limit_amount || 0;
              const drawn = +f.fsi_drawn_amount || 0;
              const util = limit > 0 ? (100*drawn/limit) : 0;
              const type = (f["fsi_facility_type@OData.Community.Display.V1.FormattedValue"] || f.fsi_name || "").toString();
              const tagShort = (type.match(/term loan/i) ? "TL" : type.match(/revolv/i) ? "RCF" : type.match(/letters of credit|^lc/i) ? "LC" : type.match(/guarantee|^lg/i) ? "LG" : type.slice(0,3).toUpperCase());
              const tagClass = tagShort.toLowerCase();
              const funded = (f["fsi_funded_status@OData.Community.Display.V1.FormattedValue"] || "").toLowerCase();
              const isFunded = funded.includes("fund") && !funded.includes("non");
              return `<div class="facility">
                <div class="tag ${tagClass}">${esc(tagShort)}</div>
                <div><div class="fac-name">${esc(f.fsi_name || type)}</div><div class="fac-sub">${esc(f.fsi_subline || f.fsi_pricing || "")}</div></div>
                <span class="tag-pill ${isFunded?"tag-funded":"tag-nonfunded"}">${isFunded?"FUNDED":"NON-FUNDED"}</span>
                <div class="miniutil"><div class="bar ${util>=95?"red":""}"><i style="width:${util}%"></i></div><div class="label">${util.toFixed(1)}% util</div></div>
                <div class="amt">${fmtMoney(limit)}<small>Drawn ${fmtMoney(drawn)}</small></div>
                <div class="util">${util.toFixed(1)}%</div>
                <div class="chev">›</div>
              </div>`;
            }).join("");
          } else {
            if (sub) sub.textContent = "0 active facilities";
            if (pill) pill.textContent = DASH;
            list.innerHTML = emptyState("No facilities on file");
          }
        }
      }
    }

    // === OTHER BANKS (lenders) ===
    {
      const card = this.findCardByTitle(doc, "Other Banks");
      if (card) {
        const list = card.querySelector("div[style*='margin-top:10px']");
        const sub = card.querySelector(".section-sub");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (d.lenders.length) {
            const totalOther = d.lenders.reduce((s,l)=>s+(+l.fsi_exposure_amount||0),0);
            if (sub) sub.textContent = `${d.lenders.length} lenders · borrower group`;
            if (pill) pill.textContent = fmtMoney(totalOther);
            list.innerHTML = d.lenders.map(l => {
              const exp = +l.fsi_exposure_amount || 0;
              const share = +l.fsi_wallet_share_pct || 0;
              const nm = l.fsi_lender_name || l.fsi_name || "Other";
              const tagShort = nm.replace(/[^A-Z]/g, "").slice(0,4) || nm.slice(0,3).toUpperCase();
              const tagClass = nm.toLowerCase().includes("hsbc")?"hsbc":nm.toLowerCase().includes("nbd")?"nbd":nm.toLowerCase().includes("chartered")?"scb":nm.toLowerCase().includes("citi")?"citi":"oth";
              return `<div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
                <div class="tag ${tagClass}">${esc(tagShort)}</div>
                <div><div class="fac-name">${esc(nm)}</div><div class="fac-sub">${esc(l["fsi_lender_kind@OData.Community.Display.V1.FormattedValue"] || "")}</div></div>
                <div class="amt">${fmtMoney(exp)}<small>share ${share.toFixed(1)}%</small></div>
                <div class="util">${share.toFixed(1)}%</div><div class="chev">›</div>
              </div>`;
            }).join("");
          } else {
            if (sub) sub.textContent = "0 lenders";
            if (pill) pill.textContent = DASH;
            list.innerHTML = emptyState("No other-bank exposure recorded");
          }
        }
      }
    }

    // === DEPOSITS ===
    const fabDeps = d.deposits.filter(x => !x.fsi_bank_name || /fab|first abu dhabi/i.test(x.fsi_bank_name));
    const otherDeps = d.deposits.filter(x => x.fsi_bank_name && !/fab|first abu dhabi/i.test(x.fsi_bank_name));
    {
      const card = this.findCardByTitle(doc, "Deposits & Liabilities with FAB");
      if (card) {
        const list = card.querySelector("div[style*='margin-top:8px']");
        const sub = card.querySelector(".section-sub");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (fabDeps.length) {
            if (sub) sub.textContent = `${fabDeps.length} accounts`;
            const total = fabDeps.reduce((s,x)=>s+(+x.fsi_balance_amount||0),0);
            if (pill) pill.textContent = fmtMoney(total);
            list.innerHTML = `<div class="dep-row"><span>Account</span><span class="right">Average</span><span class="right">EOP</span><span class="right">Rate</span><span class="right">Tenor / Mat</span></div>` +
              fabDeps.map(x => `<div class="dep-row">
                <div><div class="dep-name">${esc(x.fsi_name)}</div><div class="acct">${esc(x["fsi_deposit_type@OData.Community.Display.V1.FormattedValue"] || "")}</div></div>
                <span class="v">${fmtMoney(x.fsi_average_balance)}</span>
                <span class="v">${fmtMoney(x.fsi_balance_amount)}</span>
                <span class="v">${x.fsi_rate_pct != null ? (+x.fsi_rate_pct).toFixed(2)+"%" : "—"}</span>
                <span class="v">${esc(x.fsi_tenor || (x.fsi_maturity_date ? new Date(x.fsi_maturity_date).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) : ""))}</span>
              </div>`).join("");
          } else {
            if (sub) sub.textContent = "0 accounts";
            if (pill) pill.textContent = DASH;
            list.innerHTML = emptyState("No FAB deposits on file");
          }
        }
      }
    }
    {
      const card = this.findCardByTitle(doc, "Deposits with Other Banks");
      if (card) {
        const list = card.querySelector("div[style*='margin-top:8px']");
        const sub = card.querySelector(".section-sub");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (otherDeps.length) {
            const total = otherDeps.reduce((s,x)=>s+(+x.fsi_balance_amount||0),0);
            if (pill) pill.textContent = fmtMoney(total);
            if (sub) sub.textContent = `${otherDeps.length} relationships`;
            list.innerHTML = `<div class="dep-row"><span>Bank · Type</span><span class="right">Balance</span><span class="right">Rate</span><span class="right">Tenor</span><span class="right"></span></div>` +
              otherDeps.map(x => `<div class="dep-row">
                <div><div class="dep-name">${esc(x.fsi_bank_name)}</div><div class="acct">${esc(x["fsi_deposit_type@OData.Community.Display.V1.FormattedValue"] || "")}</div></div>
                <span class="v">${fmtMoney(x.fsi_balance_amount)}</span>
                <span class="v">${x.fsi_rate_pct != null ? (+x.fsi_rate_pct).toFixed(2)+"%" : "—"}</span>
                <span class="v">${esc(x.fsi_tenor || "")}</span><span class="v"></span>
              </div>`).join("");
          } else {
            if (sub) sub.textContent = "0 relationships";
            if (pill) pill.textContent = DASH;
            list.innerHTML = emptyState("No other-bank deposits");
          }
        }
      }
    }

    // === NEWS ===
    {
      const card = this.findCardByTitle(doc, "Overnight Intelligence");
      if (card) {
        const newsLists = card.querySelectorAll(".news-list");
        const direct = d.news.filter(n => /direct|customer|group/i.test(n["fsi_news_kind@OData.Community.Display.V1.FormattedValue"] || "")).slice(0,2);
        const sector = d.news.filter(n => !direct.includes(n)).slice(0,2);
        const render = (items: Rec[]) => items.map(n => {
          const sent = (n["fsi_sentiment@OData.Community.Display.V1.FormattedValue"] || "").toLowerCase();
          const bar = sent.includes("pos") ? "bar-green" : sent.includes("neg") ? "bar-red" : "bar-gold";
          const srcCls = (n.fsi_source||"").toLowerCase().includes("bloom") ? "src-bbg" : (n.fsi_source||"").toLowerCase().includes("reut") ? "src-reu" : (n.fsi_source||"").toLowerCase().includes("s&p") ? "src-snp" : (n.fsi_source||"").toLowerCase().includes("ft") ? "src-ft" : "src-adx";
          const when = n.fsi_published_date ? this.relTime(n.fsi_published_date) : "";
          return `<div class="news-item"><div>
            <div class="news-meta"><span class="src ${srcCls}">${esc((n.fsi_source||"").toUpperCase())}</span><span>${esc(n["fsi_news_kind@OData.Community.Display.V1.FormattedValue"] || "")}</span><span>· ${esc(when)}</span></div>
            <div class="news-head">${esc(n.fsi_name)}</div>
            <div class="news-line">${esc(n.fsi_headline || "")}</div>
          </div><div class="news-bar ${bar}"></div></div>`;
        }).join("");
        if (newsLists[0]) newsLists[0].innerHTML = direct.length ? render(direct) : emptyState("No customer news");
        if (newsLists[1]) newsLists[1].innerHTML = sector.length ? render(sector) : emptyState("No sector news");
      }
    }

    // === NOTIFICATIONS ===
    {
      const card = this.findCardByTitle(doc, "Notifications");
      if (card) {
        const list = card.querySelector("div[style*='margin-top:8px']");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (d.notifs.length) {
            const actionCount = d.notifs.filter(n => n.fsi_action_required).length;
            if (pill) pill.textContent = `${actionCount} ACTION`;
            const ico = (sev: string): [string,string] => sev.includes("crit") ? ["⚠","var(--warn-fg)"] : sev.includes("info") ? ["✓","var(--success)"] : sev.includes("high") ? ["📝","var(--gold)"] : ["📰","var(--navy)"];
            list.innerHTML = d.notifs.slice(0,4).map(n => {
              const sev = (n["fsi_severity@OData.Community.Display.V1.FormattedValue"] || "").toLowerCase();
              const [icon, bg] = ico(sev);
              return `<div class="notif"><div class="ico" style="background:${bg}">${icon}</div><div class="body"><div class="t">${esc(n.fsi_name)}</div><div class="s">${esc(n.fsi_message || "")}</div></div></div>`;
            }).join("");
          } else {
            if (pill) pill.textContent = "0 ACTION";
            list.innerHTML = emptyState("No notifications");
          }
        }
      }
    }

    // === TOP DEAL ===
    {
      const card = this.findCardByTitle(doc, "Top Deal");
      if (card) {
        const topDeal = d.deals.find(x => x.fsi_is_top_deal) || d.deals[0];
        const title = card.querySelector("div[style*='font-family:var(--serif);font-size:24px']");
        const sub = card.querySelector(".muted[style*='font-size:13px']");
        const params = card.querySelectorAll("div[style*='font-family:var(--serif);font-size:20px']");
        if (topDeal) {
          if (title) title.textContent = topDeal.fsi_name || DASH;
          if (sub) sub.textContent = topDeal.fsi_deal_summary || "";
          if (params.length >= 4) {
            (params[0] as HTMLElement).textContent = topDeal.fsi_deal_size != null ? fmtMoney(topDeal.fsi_deal_size) : DASH;
            (params[3] as HTMLElement).textContent = topDeal.fsi_close_target_date ? new Date(topDeal.fsi_close_target_date).toLocaleDateString("en-GB",{month:"short",year:"numeric"}) : DASH;
          }
        } else {
          if (title) title.textContent = DASH;
          if (sub) sub.textContent = "No active deals";
          params.forEach(p => { (p as HTMLElement).textContent = DASH; });
        }
      }
    }

    // === CROSS-SELL ===
    {
      const card = this.findCardByTitle(doc, "Cross-Sell Footprint");
      if (card) {
        const list = card.querySelector("div[style*='display:flex;flex-wrap:wrap']");
        const pill = card.querySelector(".section-right .mini-pill");
        if (list) {
          if (d.xsells.length) {
            const live = d.xsells.filter(x => (x["fsi_product_status@OData.Community.Display.V1.FormattedValue"] || "").toLowerCase().includes("live"));
            const opps = d.xsells.filter(x => !live.includes(x));
            if (pill) pill.textContent = `${live.length} of ${d.xsells.length} LIVE`;
            list.innerHTML = live.map(x => `<span class="mini-pill pill-green" style="padding:6px 12px">✓ ${esc(x.fsi_product_name)}</span>`).join("") +
                            opps.map(x => `<span class="mini-pill" style="padding:6px 12px;background:rgba(0,115,183,.1);color:var(--gold);border:1px dashed var(--gold)">○ ${esc(x.fsi_product_name)} · opportunity</span>`).join("");
          } else {
            if (pill) pill.textContent = "0 LIVE";
            list.innerHTML = emptyState("No cross-sell footprint");
          }
        }
      }
    }

    // === BORROWER ENTITY BREAKDOWN ===
    {
      const card = this.findCardByTitle(doc, "Borrower Entity Breakdown");
      if (card) {
        const top = d.borrowers.length ? [...d.borrowers].sort((a,b)=>(+b.fsi_exposure_amount||0)-(+a.fsi_exposure_amount||0)) : [];
        // Top 3 bars: Parent / Subs / JVs derived by fsi_entity_kind or fallback
        const groupSum = (kindRe: RegExp) => top.filter(b => kindRe.test(b["fsi_entity_kind@OData.Community.Display.V1.FormattedValue"] || b.fsi_sector || "")).reduce((s,b)=>s+(+b.fsi_exposure_amount||0),0);
        const totalExp = top.reduce((s,b)=>s+(+b.fsi_exposure_amount||0),0);
        const parent = groupSum(/parent/i) || (top[0] ? +top[0].fsi_exposure_amount || 0 : 0);
        const subs   = groupSum(/sub/i)    || top.slice(1).reduce((s,b)=>s+(+b.fsi_exposure_amount||0),0);
        const jvs    = groupSum(/jv|joint/i);
        const total  = totalExp || 1;
        const breakdownKvs = card.querySelectorAll(":scope > div > .kv");
        const breakdownBars = card.querySelectorAll(":scope > div > .bar");
        // first 3 kv/bar pairs are Parent/Subs/JVs
        const setRow = (i: number, label: string, amt: number) => {
          const pct = total ? (100*amt/total) : 0;
          if (breakdownKvs[i]) breakdownKvs[i].innerHTML = `<span class="k">${label}</span><span class="v">${fmtMoney(amt)} <span class="muted" style="font-weight:500">· ${pct.toFixed(0)}%</span></span>`;
          if (breakdownBars[i]) { const ii = breakdownBars[i].querySelector("i") as HTMLElement | null; if (ii) ii.style.width = `${pct}%`; }
        };
        if (top.length) { setRow(0, "Parent", parent); setRow(1, "Subsidiaries", subs); setRow(2, "JVs", jvs); }
        else {
          ["Parent","Subsidiaries","JVs"].forEach((l,i) => setRow(i, l, 0));
        }
        // Top sub exposure rows (last 2 kvs)
        const kvs = card.querySelectorAll(".kv");
        const subOnly = top.filter(b => !/parent/i.test(b["fsi_entity_kind@OData.Community.Display.V1.FormattedValue"] || "")).slice(0, 2);
        if (kvs.length >= 5) {
          [0,1].forEach(i => {
            const target = kvs[kvs.length - 2 + i];
            const b = subOnly[i];
            if (target) {
              target.innerHTML = b
                ? `<span class="k">${esc(b.fsi_name)} <span class="muted" style="font-weight:500">· ${esc(b.fsi_sector || "")}</span></span><span class="v">${fmtMoney(b.fsi_exposure_amount)}</span>`
                : `<span class="k muted" style="font-style:italic">No subsidiary on file</span><span class="v">${DASH}</span>`;
            }
          });
        }
      }
    }

    // ==================== DERIVED OVERLAYS (from existing data) ====================

    // === PRODUCT FOOTPRINT (derive from facilities by type) ===
    {
      const card = this.findCardByTitle(doc, "Product Footprint");
      if (card) {
        const tiles = card.querySelectorAll(".prod-tile");
        // Group facilities by type bucket
        const buckets: Record<string, { label: string; limit: number; drawn: number; bar: string }> = {
          wc:    { label: "Working Capital", limit: 0, drawn: 0, bar: "" },
          tl:    { label: "Term Loan",       limit: 0, drawn: 0, bar: "" },
          trade: { label: "Trade Finance",   limit: 0, drawn: 0, bar: "" },
          fx:    { label: "FX & Hedging",    limit: 0, drawn: 0, bar: "gold" },
          cash:  { label: "Cash Mgmt",       limit: 0, drawn: 0, bar: "" },
          lc:    { label: "Letter of Credit",limit: 0, drawn: 0, bar: "" },
        };
        for (const f of d.facilities) {
          const typeLabel = ((f["fsi_facility_type@OData.Community.Display.V1.FormattedValue"] || "") + " " + (f.fsi_name || "")).toLowerCase();
          const limit = +f.fsi_limit_amount || 0;
          const drawn = +f.fsi_drawn_amount || 0;
          let key = "wc";
          if (/term loan|tl\b/.test(typeLabel)) key = "tl";
          else if (/letters of credit|^lc|letter of credit/.test(typeLabel)) key = "lc";
          else if (/trade|guarantee|^lg/.test(typeLabel)) key = "trade";
          else if (/fx|hedg/.test(typeLabel)) key = "fx";
          else if (/cash mgmt|cash management/.test(typeLabel)) key = "cash";
          buckets[key].limit += limit;
          buckets[key].drawn += drawn;
        }
        const order: (keyof typeof buckets)[] = ["wc","tl","trade","fx","cash","lc"];
        order.forEach((k, idx) => {
          const t = tiles[idx];
          if (!t) return;
          const b = buckets[k];
          const util = b.limit > 0 ? (100*b.drawn/b.limit) : 0;
          const big = t.querySelector(".big");
          const sub = t.querySelector(".sub");
          const bar = t.querySelector(".bar");
          const barI = bar?.querySelector("i") as HTMLElement | null;
          if (big) big.textContent = b.limit > 0 ? fmtMoney(b.limit) : DASH;
          if (sub) sub.textContent = b.limit > 0 ? `Limit ${fmtMoney(b.limit)} · ${util.toFixed(0)}% util` : "no data";
          if (bar) {
            bar.className = "bar" + (util >= 95 ? " red" : b.bar ? " " + b.bar : "");
            if (barI) barI.style.width = `${util}%`;
          }
        });
      }
    }

    // === WALLET SHARE donut (text only) ===
    {
      const ws = a.fsi_wallet_share_pct;
      const donutCenter = doc.querySelector(".prod-card .donut .center .pct, .donut .center .pct");
      // More targeted: find inside Product Footprint card
      const pfCard = this.findCardByTitle(doc, "Product Footprint");
      if (pfCard) {
        const wsPct = pfCard.querySelector(".donut .center .pct");
        const wsLbl = pfCard.querySelector(".donut .center .lbl");
        if (wsPct) wsPct.textContent = ws != null ? `${(+ws).toFixed(1)}%` : DASH;
        if (wsLbl) {
          const totalDebt = (a.fsi_total_fab_exposure || 0) + d.lenders.reduce((s,l)=>s+(+l.fsi_exposure_amount||0),0);
          wsLbl.textContent = totalDebt > 0 ? `of ${fmtMoney(totalDebt)} wallet` : "wallet share";
        }
        // Update SVG arc
        const arc = pfCard.querySelector(".donut svg circle:last-child") as SVGCircleElement | null;
        if (arc && ws != null) {
          const c = 2 * Math.PI * 62;
          arc.setAttribute("stroke-dasharray", `${(c * (+ws) / 100).toFixed(1)} ${c.toFixed(1)}`);
        }
      }
    }

    // === DEBT COMPOSITION ===
    {
      const card = this.findCardByTitle(doc, "Debt Composition");
      if (card) {
        const fab = a.fsi_total_fab_exposure || d.facilities.reduce((s,f)=>s+(+f.fsi_limit_amount||0),0);
        const others = d.lenders.reduce((s,l)=>s+(+l.fsi_exposure_amount||0),0);
        const total = fab + others;
        const pill = card.querySelector(".section-right .mini-pill");
        if (pill) pill.textContent = total > 0 ? `TOTAL ${fmtMoney(total)}` : `TOTAL ${DASH}`;
        const pct = card.querySelector(".donut .center .pct");
        const lbl = card.querySelector(".donut .center .lbl");
        if (pct) pct.textContent = total > 0 ? fmtMoneyShort(total) + "B" : DASH;
        if (lbl) lbl.textContent = "AED · TOTAL";
        const arcs = card.querySelectorAll(".donut svg circle");
        if (arcs.length >= 3 && total > 0) {
          const c = 2 * Math.PI * 62;
          const fabLen = c * fab / total;
          const otherLen = c * others / total;
          (arcs[1] as SVGCircleElement).setAttribute("stroke-dasharray", `${fabLen.toFixed(1)} ${c.toFixed(1)}`);
          (arcs[2] as SVGCircleElement).setAttribute("stroke-dasharray", `${otherLen.toFixed(1)} ${c.toFixed(1)}`);
          (arcs[2] as SVGCircleElement).setAttribute("stroke-dashoffset", `-${fabLen.toFixed(1)}`);
        }
        const rows = card.querySelectorAll(".legend .row");
        const fabPct = total > 0 ? (100*fab/total).toFixed(1) : "0";
        const othPct = total > 0 ? (100*others/total).toFixed(1) : "0";
        if (rows[0]) rows[0].innerHTML = `<span class="sw" style="background:#002347"></span><span class="lab"><b>FAB</b></span><span class="num">${fmtMoney(fab)} · ${fabPct}%</span>`;
        if (rows[1]) rows[1].innerHTML = `<span class="sw" style="background:#0073B7"></span><span class="lab"><b>Others</b> <span class="muted">(${d.lenders.length} lenders)</span></span><span class="num">${fmtMoney(others)} · ${othPct}%</span>`;
        // Drop tagline row
        const tag = card.querySelector(".legend .muted");
        if (tag) tag.textContent = total > 0 ? (fab >= others ? "FAB is lead lender" : "FAB is sub-share") : "No exposure data";
      }
    }

    // === RELATIONSHIP HEALTH ===
    {
      const card = this.findCardByTitle(doc, "Relationship Health");
      if (card) {
        const kvs = card.querySelectorAll(".kv");
        const lead = d.coverage.find(c => c.fsi_is_lead) || d.coverage[0];
        const lastCall = d.notifs.find(n => /call|meeting/i.test(n.fsi_name || ""))?.fsi_notification_date;
        const setKv = (i: number, k: string, v: string) => { if (kvs[i]) kvs[i].innerHTML = `<span class="k">${esc(k)}</span><span class="v">${v}</span>`; };
        setKv(0, "Last Call", lastCall ? esc(this.relTime(lastCall)) : `<span class="muted" style="font-style:italic">${DASH}</span>`);
        setKv(1, "Key Contact", lead ? `${esc(lead.fsi_name)} <span class="muted" style="font-weight:500">· ${esc(lead.fsi_role_title || "")}</span>` : `<span class="muted" style="font-style:italic">${DASH}</span>`);
        const ws = a.fsi_wallet_share_pct;
        setKv(2, "Wallet Trend", ws != null ? `<span style="color:var(--success)">${(+ws).toFixed(1)}%</span> <span class="muted" style="font-weight:500">· FAB share</span>` : `<span class="muted" style="font-style:italic">${DASH}</span>`);
        setKv(3, "Service Touchpoints · 30d", d.notifs.length ? `${d.notifs.length} notifications logged` : `<span class="muted" style="font-style:italic">${DASH}</span>`);
        const pill = card.querySelector(".section-right .mini-pill");
        if (pill) {
          const ext = (a.fsi_external_rating || "").toUpperCase();
          const strong = /^A|^AA/.test(ext);
          pill.textContent = strong ? "STRONG" : (ext ? "MONITOR" : DASH);
          pill.className = "mini-pill " + (strong ? "pill-green" : "pill-amber");
        }
      }
    }

    // === PORTFOLIO CONCENTRATION (no RM book data — clear) ===
    {
      const card = this.findCardByTitle(doc, "Portfolio Concentration");
      if (card) {
        const kvs = card.querySelectorAll(".kv");
        const fabExp = a.fsi_total_fab_exposure;
        if (kvs[0]) kvs[0].innerHTML = `<span class="k">Total RM Portfolio</span><span class="v"><span class="muted" style="font-style:italic">${DASH}</span></span>`;
        if (kvs[1]) kvs[1].innerHTML = `<span class="k">Exposure to Client</span><span class="v">${fabExp != null ? fmtMoney(fabExp) : DASH}</span>`;
        // First bar after kvs[1]
        const firstBar = card.querySelectorAll(".bar")[0]?.querySelector("i") as HTMLElement | null;
        if (firstBar) firstBar.style.width = "0%";
        const sectorKv = kvs[2];
        if (sectorKv) sectorKv.innerHTML = `<span class="k">Sector Utilisation</span><span class="v"><span class="muted" style="font-style:italic">${DASH}</span></span>`;
        const secondBar = card.querySelectorAll(".bar")[1]?.querySelector("i") as HTMLElement | null;
        if (secondBar) secondBar.style.width = "0%";
        const muteds = card.querySelectorAll(".muted");
        muteds.forEach(m => { if ((m.textContent || "").match(/limit|headroom|sector limit/i)) m.textContent = ""; });
        const pill = card.querySelector(".section-right .mini-pill");
        if (pill) { pill.textContent = DASH; pill.className = "mini-pill"; }
      }
    }

    // === FACILITIES TAB: Maturity Profile / Utilisation Detail / Tenor / Currency ===
    {
      // Maturity Profile (both occurrences) — derive from facility maturity dates
      const profileCards = Array.from(doc.querySelectorAll(".card")).filter(c =>
        (c.querySelector(".section-title")?.textContent || "").trim() === "Maturity Profile");
      const today = new Date();
      const buckets = { "0-1Y": 0, "1-3Y": 0, "3-5Y": 0, "5Y+": 0 };
      for (const f of d.facilities) {
        if (!f.fsi_maturity_date) continue;
        const yrs = (new Date(f.fsi_maturity_date).getTime() - today.getTime()) / (365.25*24*3600*1000);
        const amt = +f.fsi_limit_amount || 0;
        if (yrs < 1) buckets["0-1Y"] += amt;
        else if (yrs < 3) buckets["1-3Y"] += amt;
        else if (yrs < 5) buckets["3-5Y"] += amt;
        else buckets["5Y+"] += amt;
      }
      const max = Math.max(...Object.values(buckets), 1);
      profileCards.forEach(card => {
        const labels = Object.keys(buckets);
        const bars = card.querySelectorAll(".bar");
        const kvs = card.querySelectorAll(".kv");
        labels.forEach((lbl, i) => {
          const amt = (buckets as any)[lbl] as number;
          if (kvs[i]) kvs[i].innerHTML = `<span class="k">${lbl}</span><span class="v">${amt > 0 ? fmtMoney(amt) : DASH}</span>`;
          const bi = bars[i]?.querySelector("i") as HTMLElement | null;
          if (bi) bi.style.width = `${(100*amt/max).toFixed(0)}%`;
        });
      });

      // Utilisation Detail — list per-facility util
      const utilCard = this.findCardByTitle(doc, "Utilisation Detail");
      if (utilCard) {
        const list = utilCard.querySelector("div[style*='margin-top']");
        if (list) {
          if (d.facilities.length) {
            list.innerHTML = d.facilities.map(f => {
              const limit = +f.fsi_limit_amount || 0;
              const drawn = +f.fsi_drawn_amount || 0;
              const util = limit > 0 ? (100*drawn/limit) : 0;
              return `<div class="kv"><span class="k">${esc(f.fsi_name)}</span><span class="v">${util.toFixed(1)}% <span class="muted" style="font-weight:500">· ${fmtMoney(drawn)} / ${fmtMoney(limit)}</span></span></div>
                      <div class="bar ${util>=95?"red":""}"><i style="width:${util}%"></i></div>`;
            }).join("");
          } else {
            list.innerHTML = emptyState("No facilities");
          }
        }
      }
    }

    // === LIABILITIES TAB: Liabilities by Class / Currency Mix / Tenor Mix / Currency Split / Upcoming Maturities ===
    {
      // Liabilities by Class — group deposits by type
      const card = this.findCardByTitle(doc, "Liabilities by Class");
      if (card) {
        const byType: Record<string, number> = {};
        for (const dep of d.deposits) {
          const t = dep["fsi_deposit_type@OData.Community.Display.V1.FormattedValue"] || "Other";
          byType[t] = (byType[t] || 0) + (+dep.fsi_balance_amount || 0);
        }
        const entries = Object.entries(byType).sort((a,b) => b[1] - a[1]);
        const total = entries.reduce((s,[,v])=>s+v, 0) || 1;
        const kvs = card.querySelectorAll(".kv");
        const bars = card.querySelectorAll(".bar");
        kvs.forEach((kv, i) => {
          const [t, v] = entries[i] || ["", 0];
          if (t) {
            kv.innerHTML = `<span class="k">${esc(t)}</span><span class="v">${fmtMoney(v)} <span class="muted" style="font-weight:500">· ${(100*v/total).toFixed(0)}%</span></span>`;
            const bi = bars[i]?.querySelector("i") as HTMLElement | null;
            if (bi) bi.style.width = `${(100*v/total).toFixed(0)}%`;
          } else {
            kv.innerHTML = `<span class="k muted" style="font-style:italic">${DASH}</span><span class="v">${DASH}</span>`;
            const bi = bars[i]?.querySelector("i") as HTMLElement | null;
            if (bi) bi.style.width = "0%";
          }
        });
      }

      // Upcoming Maturities & Resets — next facility/deposit maturities
      const upCard = this.findCardByTitle(doc, "Upcoming Maturities");
      if (upCard) {
        const list = upCard.querySelector("div[style*='margin-top']");
        const upcoming = [...d.facilities, ...d.deposits]
          .filter(x => x.fsi_maturity_date)
          .map(x => ({ name: x.fsi_name, dt: new Date(x.fsi_maturity_date), amt: +x.fsi_limit_amount || +x.fsi_balance_amount || 0 }))
          .filter(x => x.dt.getTime() >= Date.now())
          .sort((a,b) => a.dt.getTime() - b.dt.getTime())
          .slice(0, 6);
        if (list) {
          list.innerHTML = upcoming.length
            ? upcoming.map(u => `<div class="kv"><span class="k">${esc(u.name)}</span><span class="v">${u.dt.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})} <span class="muted" style="font-weight:500">· ${fmtMoney(u.amt)}</span></span></div>`).join("")
            : emptyState("No upcoming maturities on file");
        }
      }

      // Tenor Mix / Currency Mix / Currency Split / FAB Wallet Share — no fields → blank
      ["Tenor Mix", "Currency Mix", "Currency Split", "FAB Wallet Share"].forEach(title => {
        const c = this.findCardByTitle(doc, title);
        if (!c) return;
        const kvs = c.querySelectorAll(".kv");
        const bars = c.querySelectorAll(".bar");
        kvs.forEach(kv => { (kv as HTMLElement).innerHTML = `<span class="k muted" style="font-style:italic">${DASH}</span><span class="v">${DASH}</span>`; });
        bars.forEach(b => { const i = b.querySelector("i") as HTMLElement | null; if (i) i.style.width = "0%"; });
        const pill = c.querySelector(".section-right .mini-pill");
        if (pill) { pill.textContent = DASH; pill.className = "mini-pill"; }
      });
    }
  }

  private findCardByTitle(doc: Document, titleSubstr: string): HTMLElement | null {
    const cards = Array.from(doc.querySelectorAll(".card"));
    for (const c of cards) {
      const t = c.querySelector(".section-title");
      if (t && (t.textContent || "").toLowerCase().includes(titleSubstr.toLowerCase())) return c as HTMLElement;
    }
    return null;
  }

  private fmtClientSince(iso: string): string {
    const d = new Date(iso);
    const yrs = Math.floor((Date.now() - d.getTime()) / (365.25*24*3600*1000));
    return `${d.getFullYear()} · ${yrs}y`;
  }

  private relTime(iso: string): string {
    const ms = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(ms/60000);
    if (mins < 60) return `${mins} min ago`;
    const hrs = Math.floor(mins/60);
    if (hrs < 24) return `${hrs}h ${mins%60}m ago`;
    const days = Math.floor(hrs/24);
    return `${days}d ago`;
  }
}
