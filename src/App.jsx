import { useEffect, useState } from "react";

export default function MountainViewProposalDeck() {
  const slides = [
    {
      eyebrow: "Fajem & Co.",
      title: "Exit Strategy & Sale Preparation",
      body: ["MountainView Property Management Group Inc.", "Prepared by Fajem & Co."],
      footer: "Private advisory proposal · 2026",
    },
    {
      eyebrow: "Opening",
      title: "Selling a business is not a transaction.",
      body: [
        "It is the result of how the business is structured, understood, and presented to a buyer.",
        "This engagement is designed to turn MountainView into a cleaner, more credible, and more transferable company before it enters a sale process.",
      ],
    },
    {
      eyebrow: "Company Context",
      title: "A diversified service business with real demand.",
      body: [
        "MountainView currently operates across Airbnb management, maintenance and renovations, landscaping, hardscaping, decks, fences, and residential and commercial snow removal.",
        "The opportunity is not to invent demand. It is to structure what already exists into a business a buyer can understand and trust.",
      ],
    },
    {
      eyebrow: "Current Position",
      title: "The business has potential, but the structure is working against valuation.",
      bullets: [
        "Financial records require normalization and reconstruction",
        "Personal uses of company funds distort true performance",
        "Operations are not consistently documented across service lines",
        "Online presence is fragmented and reputation carries avoidable risk",
        "Ownership dependency remains too high for a clean transfer",
      ],
    },
    {
      eyebrow: "The Problem",
      title: "Profit is not the same thing as value.",
      body: [
        "A business can generate revenue and still be discounted heavily by buyers.",
        "When the financials are unclear, operations live in the owner’s head, and the public brand sends mixed signals, buyers price in uncertainty immediately.",
      ],
    },
    {
      eyebrow: "Buyer Perspective",
      title: "What serious buyers actually look for.",
      bullets: [
        "Clean and defensible financial reporting",
        "Transferable systems and repeatable workflows",
        "Reduced owner dependency",
        "A credible management and staffing structure",
        "A brand presence that supports trust rather than raising questions",
      ],
      footer: "Without these, value is discounted.",
    },
    {
      eyebrow: "Engagement Objective",
      title: "Prepare MountainView to be evaluated as an asset, not just an owner-run business.",
      body: [
        "The purpose of this mandate is to rebuild clarity, operational structure, and market credibility so the company can be positioned for a higher quality exit.",
      ],
    },
    {
      eyebrow: "Scope",
      title: "A full transformation mandate executed in six phases.",
      bullets: [
        "Financial Reconstruction",
        "AI Bookkeeping System Implementation",
        "Operational Structuring",
        "Brand and Market Positioning",
        "Exit Packaging",
        "Strategic Advisory Through Sale Readiness",
      ],
    },
    {
      eyebrow: "Phase 01",
      title: "Financial Reconstruction",
      body: [
        "Establishing what the business actually earns, what it actually spends, and what a buyer can reasonably rely on.",
      ],
      bullets: [
        "Review and normalize financial records",
        "Separate personal and business expenditures",
        "Reconstruct profit and loss visibility",
        "Identify true margins, cash flow, and add-backs",
        "Build a clearer valuation foundation",
      ],
    },
    {
      eyebrow: "Phase 02",
      title: "AI Bookkeeping System Implementation",
      body: [
        "Creating a smarter financial operating layer so the business can maintain cleaner books going forward.",
      ],
      bullets: [
        "Implement and configure an AI-powered bookkeeping system tailored to MountainView’s service lines",
        "Create workflows for categorizing revenue, expenses, vendor payments, and job-related costs",
        "Support cleaner monthly reporting and financial visibility",
        "Reduce manual bookkeeping friction and recurring owner confusion",
        "Create a stronger financial data foundation for valuation and buyer diligence",
      ],
    },
    {
      eyebrow: "Phase 03",
      title: "Operational Structuring",
      body: ["Turning a collection of services into a documented operating company."],
      bullets: [
        "Create SOPs across each service line",
        "Define employee roles and responsibilities",
        "Document workflows, handoffs, and standards",
        "Create internal manuals and operating guidance",
        "Reduce reliance on owner memory and intervention",
      ],
    },
    {
      eyebrow: "Phase 04",
      title: "Brand and Market Positioning",
      body: ["Rebuilding how the company appears to customers, partners, and future buyers."],
      bullets: [
        "Full website redesign",
        "SEO improvement and search visibility work",
        "Stronger online positioning across service categories",
        "Google Business cleanup and listing consolidation strategy",
        "Reputation repair plan addressing conflicting review history",
      ],
    },
    {
      eyebrow: "Reputation Risk",
      title: "The current online footprint is actively weakening trust.",
      body: [
        "One Google profile shows only two reviews, both one star, while another listing carries 26 reviews and a 4.2 rating.",
        "That inconsistency creates confusion for prospects and raises avoidable questions for any buyer performing diligence.",
      ],
    },
    {
      eyebrow: "Phase 05",
      title: "Exit Packaging",
      body: ["Making the company easier to understand, easier to diligence, and easier to buy."],
      bullets: [
        "Prepare a structured sale-readiness package",
        "Build a clearer business narrative for buyers",
        "Organize financial and operational materials",
        "Clarify service lines and revenue story",
        "Support valuation framing with cleaner documentation",
      ],
    },
    {
      eyebrow: "Phase 06",
      title: "Strategic Advisory",
      body: ["Providing senior guidance as the business is prepared for market."],
      bullets: [
        "Advise on readiness priorities and sequencing",
        "Support positioning decisions before sale",
        "Help identify what buyers will question first",
        "Align the business toward a cleaner exit path",
      ],
    },
    {
      eyebrow: "What This Changes",
      title: "The work is designed to change how the business is perceived.",
      bullets: [
        "From messy financials to clearer financial visibility",
        "From owner-dependent execution to documented systems",
        "From weak digital credibility to stronger market presentation",
        "From fragmented operations to a more transferable company",
      ],
    },
    {
      eyebrow: "Expected Outcome",
      title: "A business that presents with more clarity, more trust, and more transferability.",
      bullets: [
        "Higher quality buyer conversations",
        "Stronger support for valuation discussions",
        "Better diligence readiness",
        "A smoother path to market",
      ],
    },
    {
      eyebrow: "Engagement Structure",
      title: "This is a private advisory mandate.",
      body: [
        "Not a listing service. Not a one-time deliverable. Not a light consulting engagement.",
        "This mandate involves financial reconstruction, AI bookkeeping system implementation, business restructuring, operational documentation, digital repositioning, and exit preparation.",
      ],
    },
    {
      eyebrow: "What You Receive",
      title: "A complete, sale-ready business package.",
      bullets: [
        "Reconstructed and normalized financials with clear P&L visibility",
        "Implemented AI-powered bookkeeping system for cleaner ongoing reporting",
        "Bookkeeping workflow for categorizing expenses, revenue, and job-level costs",
        "Valuation support and financial add-back analysis",
        "Standard Operating Procedures across all service lines",
        "Employee role matrix and responsibility framework",
        "Internal operations manual and workflow documentation",
        "Fully redesigned website aligned with a premium positioning",
        "SEO improvements and structured service pages",
        "Google Business consolidation and reputation strategy",
        "Organized sale-readiness package for buyer review",
        "Clear business narrative and positioning for acquisition",
      ],
    },
    {
      eyebrow: "Investment",
      title: "$50,000",
      body: ["Structured as a fixed-fee engagement for the scope required to prepare MountainView for sale."],
      bullets: [
        "Minimum $15,000 due upon signing the agreement",
        "Remaining balance to be divided on a month-to-month basis during the engagement",
        "Any outstanding balance due in full upon completion of the mandate",
      ],
      footer: "Private advisory engagement · fixed scope · structured payment schedule",
    },
    {
      eyebrow: "Why Fajem & Co.",
      title: "We do not approach this like brokers.",
      body: [
        "We build businesses into more credible assets before they are brought into serious sale conversations.",
        "That means cleaner numbers, better structure, stronger positioning, and a company that holds more value outside the owner.",
      ],
    },
    {
      eyebrow: "Next Step",
      title: "Engagement initiation and document collection.",
      body: [
        "Once the agreement is signed, we will begin with financial reconstruction.",
        "We will require a range of financial and operational documents and will be in direct contact to request and organize all required materials.",
        "This step establishes the foundation for all subsequent phases of the engagement.",
      ],
      footer: "Prepared for MountainView Property Management Group Inc.",
    },
  ];

  return <ProposalPresentation slides={slides} />;
}

function ProposalPresentation({ slides }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const goToSlide = (index) => {
    const safeIndex = Math.max(0, Math.min(index, slides.length - 1));
    setCurrentSlide(safeIndex);
  };

  useEffect(() => {
    // Slightly longer intro for mobile / first impression
    const timer = setTimeout(() => setIsLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight" || event.key === " " || event.key === "Enter") {
        event.preventDefault();
        goToSlide(currentSlide + 1);
      }

      if (event.key === "ArrowLeft" || event.key === "Backspace") {
        event.preventDefault();
        goToSlide(currentSlide - 1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, slides.length]);

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  if (isLoading) {
    return (
      <div className="proposal-root loading-root">
        <style>{proposalStyles}</style>
        <div className="loading-screen">
          <div className="loading-mark">FAJEM & CO.</div>
          <div className="loading-line" />
          <div className="loading-copy">Preparing private advisory proposal</div>
        </div>
      </div>
    );
  }

  return (
    <div className="proposal-root">
      <style>{proposalStyles}</style>

      <header className="proposal-header">
        <div className="proposal-header-inner">
          <div>
            <div className="brand">FAJEM & CO.</div>
            <div className="subbrand">Private Advisory Proposal</div>
          </div>
          <div className="client-name">MountainView Property Management Group Inc.</div>
        </div>
      </header>

      <main className="presentation-stage">
        <section className="slide active-slide" key={currentSlide}>
          <div className="slide-inner">
            <div className="slide-number">{String(currentSlide + 1).padStart(2, "0")}</div>
            <div className="content">
              <div className="eyebrow-row">
                <span className="eyebrow-line" />
                <span className="eyebrow">{slide.eyebrow}</span>
              </div>

              <h1 className="title">{slide.title}</h1>

              {slide.body && (
                <div className="body">
                  {slide.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              )}

              {slide.bullets && (
                <div className="bullets">
                  {slide.bullets.map((bullet, i) => (
                    <div className="bullet" key={i}>
                      <span className="dot" />
                      <p>{bullet}</p>
                    </div>
                  ))}
                </div>
              )}

              {slide.footer && <div className="footer">{slide.footer}</div>}
            </div>
          </div>
        </section>
      </main>

      <div className="deck-controls">
        <button onClick={() => goToSlide(currentSlide - 1)} disabled={currentSlide === 0}>
          Previous
        </button>
        <div className="counter">
          {String(currentSlide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </div>
        <button onClick={() => goToSlide(currentSlide + 1)} disabled={currentSlide === slides.length - 1}>
          Next
        </button>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

const proposalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');

  * { box-sizing: border-box; }

  html, body, #root {
    margin: 0;
    width: 100%;
    height: 100%;
    background: #f4f1ea;
  }

  body { margin: 0; }

  button { font: inherit; }

  .proposal-root {
    min-height: 100vh;
    height: 100vh;
    overflow: hidden;
    background:
      radial-gradient(circle at 16% 14%, rgba(255,255,255,0.86), transparent 28%),
      radial-gradient(circle at 92% 18%, rgba(23,23,23,0.055), transparent 26%),
      #f4f1ea;
    color: #171717;
    font-family: 'Inter', system-ui, sans-serif;
    text-align: left;
  }

  .loading-root {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .loading-screen {
    display: grid;
    place-items: center;
    gap: 22px;
    animation: fadeIn 1200ms ease forwards;
  }

  .loading-mark {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(34px, 6vw, 72px);
    letter-spacing: 0.2em;
    color: #171717;
  }

  .loading-line {
    width: 220px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(23,23,23,0.75), transparent);
    transform-origin: center;
    animation: lineLoad 1800ms ease-in-out infinite;
  }

  .loading-copy {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.32em;
    color: #646464;
    opacity: 0;
    animation: fadeIn 800ms ease forwards;
    animation-delay: 400ms;
  }

  .proposal-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 40;
    border-bottom: 1px solid rgba(23,23,23,0.1);
    background: rgba(244,241,234,0.82);
    backdrop-filter: blur(18px);
  }

  .proposal-header-inner {
    max-width: 1440px;
    margin: 0 auto;
    padding: 14px 42px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .brand {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    letter-spacing: 0.18em;
    color: #171717;
    line-height: 1;
  }

  .subbrand, .client-name, .eyebrow, .slide-number, .footer, .counter {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.28em;
    color: #646464;
  }

  .subbrand { margin-top: 6px; }

  .presentation-stage {
    height: 100vh;
    width: 100vw;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .slide::-webkit-scrollbar {
    width: 6px;
  }

  .slide::-webkit-scrollbar-thumb {
    background: rgba(23,23,23,0.2);
    border-radius: 999px;
  }

  .slide {
    position: relative;
    height: 100vh;
    width: 100vw;
    display: flex;
    align-items: center;
    padding: 86px 42px 72px;
    overflow: hidden;
  }

  .slide::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, rgba(23,23,23,0.04), transparent 18%, transparent 82%, rgba(23,23,23,0.04)),
      radial-gradient(circle at top left, rgba(255,255,255,0.72), transparent 42%);
    pointer-events: none;
  }

  .slide::after {
    content: '';
    position: absolute;
    left: 42px;
    right: 42px;
    bottom: 52px;
    height: 1px;
    background: rgba(23,23,23,0.1);
  }

  .active-slide .slide-inner {
    animation: slideIn 520ms cubic-bezier(.2,.8,.2,1) both;
  }

  .slide-inner {
    position: relative;
    width: 100%;
    max-width: 1380px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 54px minmax(0, 1fr);
    gap: 34px;
  }

  .slide-number { padding-top: 18px; }

  .content {
    max-width: 1050px;
    text-align: left;
  }

  .eyebrow-row {
    display: inline-flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 26px;
  }

  .eyebrow-line {
    width: 62px;
    height: 1px;
    background: rgba(23,23,23,0.25);
  }

  .title {
    margin: 0;
    text-align: left;
    max-width: 1080px;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(54px, 6.5vw, 100px);
    line-height: 0.93;
    letter-spacing: -0.042em;
    font-weight: 600;
    color: #171717;
  }

  .body {
    margin-top: 38px;
    max-width: 790px;
    display: grid;
    gap: 18px;
  }

  .body p {
    margin: 0;
    font-size: 18px;
    line-height: 1.75;
    color: #333333;
  }

  .bullets {
    margin-top: 38px;
    max-width: 860px;
    display: grid;
    gap: 0;
  }

  .bullet {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    border-top: 1px solid rgba(23,23,23,0.12);
    padding: 15px 0;
  }

  .dot {
    width: 7px;
    height: 7px;
    margin-top: 12px;
    border-radius: 999px;
    background: #171717;
    flex: 0 0 auto;
  }

  .bullet p {
    margin: 0;
    font-size: 17px;
    line-height: 1.55;
    color: #2e2e2e;
  }

  .footer {
    margin-top: 40px;
    padding-top: 18px;
    border-top: 1px solid rgba(23,23,23,0.16);
    max-width: 760px;
  }

  .deck-controls {
    position: fixed;
    right: 34px;
    bottom: 24px;
    z-index: 50;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 12px;
    border: 1px solid rgba(23,23,23,0.12);
    background: rgba(244,241,234,0.78);
    backdrop-filter: blur(18px);
    border-radius: 999px;
    box-shadow: 0 20px 60px rgba(23,23,23,0.08);
  }

  .deck-controls button {
    border: 0;
    background: transparent;
    color: #171717;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    cursor: pointer;
    padding: 8px 10px;
    border-radius: 999px;
  }

  .deck-controls button:hover:not(:disabled) {
    background: rgba(23,23,23,0.06);
  }

  .deck-controls button:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .counter {
    min-width: 74px;
    text-align: center;
    letter-spacing: 0.18em;
  }

  .progress-track {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 3px;
    background: rgba(23,23,23,0.08);
    z-index: 60;
  }

  .progress-fill {
    height: 100%;
    background: #171717;
    transition: width 420ms ease;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(16px) scale(0.992); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes lineLoad {
    0% { transform: scaleX(0.22); opacity: 0.35; }
    50% { transform: scaleX(1); opacity: 1; }
    100% { transform: scaleX(0.22); opacity: 0.35; }
  }

  @media (max-width: 900px) {
    html, body, #root {
      height: 100%;
      overflow: hidden;
    }

    .proposal-root {
      height: 100dvh;
      overflow: hidden;
    }

    .presentation-stage {
      height: 100dvh;
      overflow: hidden;
    }

    .proposal-header-inner {
      padding: 12px 20px;
    }

    .brand { font-size: 19px; }
    .client-name { display: none; }

    .slide {
      height: 100dvh;
      min-height: 100dvh;
      align-items: flex-start;
      padding: 78px 20px 92px;
      overflow-y: auto;
      overflow-x: hidden;
      -webkit-overflow-scrolling: touch;
    }

    .slide::-webkit-scrollbar {
      display: none;
    }

    .slide::after {
      left: 22px;
      right: 22px;
      bottom: 62px;
    }

    .slide-inner {
      grid-template-columns: 1fr;
      gap: 10px;
      min-height: calc(100dvh - 170px);
      align-content: center;
      padding-bottom: 8px;
    }

    .slide-number { padding-top: 0; }

    .eyebrow-row {
      margin-bottom: 18px;
      gap: 12px;
    }

    .eyebrow-line { width: 36px; }

    .title {
      font-size: clamp(32px, 8.8vw, 48px);
      line-height: 1.02;
      letter-spacing: -0.032em;
    }

    .body {
      margin-top: 24px;
      gap: 12px;
    }

    .body p,
    .bullet p {
      font-size: 13.5px;
      line-height: 1.5;
    }

    .bullets { margin-top: 20px; }

    .bullet {
      gap: 10px;
      padding: 8px 0;
    }

    .dot {
      width: 6px;
      height: 6px;
      margin-top: 8px;
    }

    .footer {
      margin-top: 24px;
      font-size: 8.5px;
      letter-spacing: 0.18em;
    }

    .deck-controls {
      left: 14px;
      right: 14px;
      bottom: 14px;
      justify-content: space-between;
      background: rgba(244,241,234,0.9);
    }

    .deck-controls button {
      font-size: 9px;
      letter-spacing: 0.16em;
      padding: 8px 6px;
    }

    .counter {
      font-size: 9px;
      min-width: 66px;
    }
  }

  @media (max-height: 760px) and (min-width: 901px) {
    .title { font-size: clamp(48px, 5.5vw, 78px); }
    .body { margin-top: 28px; }
    .bullets { margin-top: 28px; }
    .bullet { padding: 10px 0; }
    .body p, .bullet p { font-size: 15px; line-height: 1.48; }
  }
`;
