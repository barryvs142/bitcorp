"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, TrendingUp } from "lucide-react";

const sectors = [
  {
    label: "FinTech",
    symbols: [
      { proName: "NYSE:V", description: "Visa (V)" },
      { proName: "NYSE:MA", description: "Mastercard (MA)" },
      { proName: "NASDAQ:PYPL", description: "PayPal (PYPL)" },
      { proName: "NASDAQ:COIN", description: "Coinbase (COIN)" },
      { proName: "NASDAQ:SOFI", description: "SoFi (SOFI)" },
    ],
  },
  {
    label: "MedTech",
    symbols: [
      { proName: "NYSE:ABT", description: "Abbott (ABT)" },
      { proName: "NYSE:MDT", description: "Medtronic (MDT)" },
      { proName: "NYSE:BSX", description: "Boston Scientific (BSX)" },
      { proName: "NASDAQ:ISRG", description: "Intuitive Surgical (ISRG)" },
      { proName: "NASDAQ:DXCM", description: "Dexcom (DXCM)" },
    ],
  },
  {
    label: "Info & Comms Tech",
    symbols: [
      { proName: "NASDAQ:MSFT", description: "Microsoft (MSFT)" },
      { proName: "NASDAQ:NVDA", description: "NVIDIA (NVDA)" },
      { proName: "NASDAQ:CSCO", description: "Cisco (CSCO)" },
      { proName: "NASDAQ:QCOM", description: "Qualcomm (QCOM)" },
      { proName: "NASDAQ:TMUS", description: "T-Mobile (TMUS)" },
    ],
  },
];

type Symbol = (typeof sectors)[number]["symbols"][number];
const allSymbols = sectors.flatMap((sector) => sector.symbols);

// Mount TradingView's documented iframe widget only inside this container.
// Remount on sector changes so the provider receives the new symbol list.
function QuoteTape({ symbols, label }: { symbols: Symbol[]; label: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "mounted" | "unavailable">("loading");

  useEffect(() => {
    const host = container.current;
    if (!host) return;

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.type = "text/javascript";
    script.textContent = JSON.stringify({
      symbols,
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: false,
      displayMode: "compact",
      locale: "en",
    });

    const observer = new MutationObserver(() => {
      const frame = host.querySelector("iframe");
      if (frame) {
        frame.title = `${label} stock market quotes`;
        setState("mounted");
        observer.disconnect();
      }
    });
    observer.observe(host, { childList: true, subtree: true });
    const timeout = window.setTimeout(() => setState((previous) => previous === "mounted" ? previous : "unavailable"), 12000);
    script.onerror = () => setState("unavailable");
    host.append(widget, script);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      script.onerror = null;
      host.replaceChildren();
    };
  }, [symbols, label]);

  return (
    <div className="min-w-0">
      {state !== "mounted" && (
        <div className="flex min-h-[46px] items-center gap-4 overflow-x-auto px-4 py-2 text-xs text-stone-300">
          <span role="status" className="shrink-0 text-stone-400">
            {state === "loading" ? "Loading market quotes…" : "Quotes temporarily unavailable."}
          </span>
          {symbols.map((symbol) => (
            <a key={symbol.proName} href={`https://www.tradingview.com/symbols/${symbol.proName.replace(":", "-")}/`} target="_blank" rel="noopener noreferrer" className="shrink-0 font-medium hover:text-[var(--color-gold-light)] underline-offset-4 hover:underline">
              {symbol.proName.split(":")[1]}
            </a>
          ))}
        </div>
      )}
      <div ref={container} className="tradingview-widget-container min-w-0 overflow-hidden" />
    </div>
  );
}

export function MarketTicker() {
  const [selected, setSelected] = useState("All sectors");
  const [expanded, setExpanded] = useState(true);
  const symbols = sectors.find((sector) => sector.label === selected)?.symbols ?? allSymbols;

  return (
    <section aria-label="Technology stock market ticker" className="min-w-0 border-b border-[var(--color-gold)]/30 bg-[var(--color-charcoal)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <TrendingUp className="size-4 text-[var(--color-gold-light)]" aria-hidden="true" />
          Market watch
        </h2>
        <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="market-quote-tape" className="ml-auto order-1 sm:order-2 flex items-center gap-1 text-xs text-stone-300 hover:text-white rounded focus-visible:outline-2 focus-visible:outline-[var(--color-gold-light)]">
          {expanded ? "Hide ticker" : "Show ticker"}
          {expanded ? <ChevronUp className="size-3.5" aria-hidden="true" /> : <ChevronDown className="size-3.5" aria-hidden="true" />}
        </button>
        <div role="group" aria-label="Filter stock ticker by sector" className="order-2 sm:order-1 flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {["All sectors", ...sectors.map((sector) => sector.label)].map((label) => (
            <button key={label} type="button" aria-pressed={selected === label} onClick={() => { setSelected(label); setExpanded(true); }} className={`rounded-md px-2 py-1.5 sm:px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-gold-light)] ${selected === label ? "bg-[var(--color-gold)] text-[var(--color-charcoal)]" : "text-stone-300 hover:bg-white/10 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div id="market-quote-tape" hidden={!expanded}>
        {expanded && <QuoteTape key={selected} symbols={symbols} label={selected} />}
        <p className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-2 pt-1 text-[11px] leading-relaxed text-stone-400">
          Market data by <a href="https://www.tradingview.com/markets/stocks-usa/" target="_blank" rel="noopener noreferrer nofollow" className="text-stone-300 underline underline-offset-2 hover:text-[var(--color-gold-light)]">TradingView</a>. Quotes update automatically and may be delayed by exchanges.
        </p>
      </div>
    </section>
  );
}
