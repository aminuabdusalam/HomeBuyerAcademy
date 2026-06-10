const CHAPTERS = [
  {
    id: 1,
    title: "Financial Readiness",
    icon: "💰",
    description: "Assess your finances and understand what you can afford before starting your home search.",
    content: `
      <h2>💰 Financial Readiness</h2>
      <p>Before you even start browsing homes, you need a clear picture of your financial health. This chapter covers everything you need to know about preparing your finances for the biggest purchase of your life.</p>

      <div class="info-card">
        <h3>📊 Know Your Credit Score</h3>
        <p>Your <strong>credit score</strong> is a number (300–850) that tells lenders how risky it is to lend you money. The higher the score, the better mortgage rates you'll get.</p>
        <ul>
          <li><strong>Excellent:</strong> 750+ — Best rates available</li>
          <li><strong>Good:</strong> 700–749 — Very competitive rates</li>
          <li><strong>Fair:</strong> 650–699 — Higher rates, but still qualifiable</li>
          <li><strong>Poor:</strong> Below 650 — May need to improve before buying</li>
        </ul>
        <p>💡 <em>You can check your credit score for free at AnnualCreditReport.com. Do this at least 6 months before you plan to buy.</em></p>
      </div>

      <div class="info-card">
        <h3>🏦 Understand Debt-to-Income Ratio (DTI)</h3>
        <p>Your <strong>DTI ratio</strong> compares your monthly debt payments to your gross monthly income. Lenders use this to determine how much mortgage you can handle.</p>
        <p><strong>How to calculate:</strong> Add up all monthly debt payments (car loan, student loans, credit cards, etc.) and divide by your gross monthly income.</p>
        <p>Example: $2,000 in debts ÷ $6,000 income = 33% DTI</p>
        <ul>
          <li><strong>Ideal:</strong> Below 36%</li>
          <li><strong>Acceptable:</strong> 36%–43%</li>
          <li><strong>Risky:</strong> Above 43% — most lenders won't approve</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>💵 Saving for Your Down Payment</h3>
        <p>The <strong>down payment</strong> is the upfront cash you pay toward the home's price. The rest is covered by your mortgage.</p>
        <ul>
          <li><strong>Conventional loans:</strong> Typically 5–20% down</li>
          <li><strong>FHA loans:</strong> As low as 3.5% down</li>
          <li><strong>VA loans:</strong> 0% down for eligible veterans</li>
          <li><strong>USDA loans:</strong> 0% down in eligible rural areas</li>
        </ul>
        <p>⚠️ <em>If you put less than 20% down on a conventional loan, you'll pay <strong>Private Mortgage Insurance (PMI)</strong> — an extra monthly fee until you reach 20% equity.</em></p>
      </div>

      <div class="info-card">
        <h3>🧾 Don't Forget Closing Costs</h3>
        <p><strong>Closing costs</strong> are fees paid when you finalize the purchase. They typically run <strong>2–5% of the home's price</strong>.</p>
        <p>On a $300,000 home, expect $6,000–$15,000 in closing costs — on top of your down payment.</p>
        <p>These include appraisal fees, title insurance, attorney fees, loan origination fees, and more.</p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Credit Score</dt><dd>A number (300–850) representing your creditworthiness.</dd>
          <dt>DTI Ratio</dt><dd>Debt-to-Income ratio — your monthly debts divided by gross income.</dd>
          <dt>Down Payment</dt><dd>The upfront cash you pay toward the home price.</dd>
          <dt>PMI</dt><dd>Private Mortgage Insurance — required if down payment is less than 20%.</dd>
          <dt>Closing Costs</dt><dd>Fees (2–5% of home price) paid at the final purchase transaction.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Check your credit score from all 3 bureaus",
      "Calculate your debt-to-income ratio",
      "Set a target savings goal for down payment",
      "Research closing cost estimates in your area",
      "Start a dedicated home savings account",
      "Pay down high-interest debts"
    ],
    quiz: [
      {
        question: "What is generally considered a 'good' credit score for getting competitive mortgage rates?",
        options: ["500–600", "600–650", "700–749", "850+"],
        correct: 2,
        explanation: "A credit score of 700–749 is considered 'good' and qualifies you for very competitive mortgage rates."
      },
      {
        question: "What does DTI stand for?",
        options: ["Down-payment Tax Index", "Debt-to-Income ratio", "Daily Transaction Interest", "Deferred Tax Income"],
        correct: 1,
        explanation: "DTI stands for Debt-to-Income ratio. It compares your monthly debt payments to your gross monthly income."
      },
      {
        question: "If you put less than 20% down on a conventional loan, what extra cost will you pay?",
        options: ["Property tax surcharge", "Private Mortgage Insurance (PMI)", "Closing cost penalty", "Higher interest rate penalty"],
        correct: 1,
        explanation: "Private Mortgage Insurance (PMI) is required when your down payment is less than 20% on a conventional loan."
      },
      {
        question: "Closing costs typically range from what percentage of the home's price?",
        options: ["0.5–1%", "2–5%", "10–15%", "20–25%"],
        correct: 1,
        explanation: "Closing costs typically run 2–5% of the home's purchase price, covering fees like appraisal, title insurance, and loan origination."
      }
    ]
  },
  {
    id: 2,
    title: "Understanding Mortgages",
    icon: "🏛️",
    description: "Learn about the different types of mortgages, interest rates, and how loans actually work.",
    content: `
      <h2>🏛️ Understanding Mortgages</h2>
      <p>A mortgage is a loan specifically for buying property. The home itself serves as <strong>collateral</strong> — meaning the lender can take the home if you don't repay. Let's break down how mortgages work.</p>

      <div class="info-card">
        <h3>📋 Anatomy of a Mortgage Payment</h3>
        <p>Your monthly payment is often called <strong>PITI</strong>:</p>
        <ul>
          <li><strong>P</strong>rincipal — The portion that reduces your loan balance</li>
          <li><strong>I</strong>nterest — The cost of borrowing money</li>
          <li><strong>T</strong>axes — Property taxes (often escrowed)</li>
          <li><strong>I</strong>nsurance — Homeowner's insurance (often escrowed)</li>
        </ul>
        <p>💡 <em>In the early years, most of your payment goes toward interest. Over time, more goes to principal — this is called <strong>amortization</strong>.</em></p>
      </div>

      <div class="info-card">
        <h3>🔀 Fixed-Rate vs. Adjustable-Rate</h3>
        <p><strong>Fixed-Rate Mortgage:</strong> The interest rate stays the same for the entire loan term. Your payment is predictable.</p>
        <p><strong>Adjustable-Rate Mortgage (ARM):</strong> The rate starts lower but can change after an initial period (e.g., 5/1 ARM = fixed for 5 years, then adjusts yearly).</p>
        <ul>
          <li>Fixed-rate is safer and more popular for first-time buyers</li>
          <li>ARMs can save money if you plan to sell or refinance within a few years</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>📅 Common Loan Terms</h3>
        <ul>
          <li><strong>30-year:</strong> Lower monthly payments, more total interest paid</li>
          <li><strong>15-year:</strong> Higher monthly payments, much less total interest</li>
          <li><strong>20-year:</strong> A middle ground between the two</li>
        </ul>
        <p>Example: On a $250,000 loan at 6.5%:</p>
        <ul>
          <li>30-year: ~$1,580/month → ~$319,000 total interest</li>
          <li>15-year: ~$2,178/month → ~$142,000 total interest</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🏷️ Types of Mortgages</h3>
        <ul>
          <li><strong>Conventional:</strong> Not government-backed. Requires higher credit scores (620+). Best rates with 20%+ down.</li>
          <li><strong>FHA:</strong> Backed by Federal Housing Administration. Lower credit (580+), 3.5% down. Great for first-time buyers.</li>
          <li><strong>VA:</strong> For veterans/active military. No down payment, no PMI.</li>
          <li><strong>USDA:</strong> For rural properties. No down payment. Income limits apply.</li>
        </ul>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Amortization</dt><dd>The gradual shift from paying mostly interest to mostly principal over the life of the loan.</dd>
          <dt>Escrow</dt><dd>An account managed by your lender to pay property taxes and insurance on your behalf.</dd>
          <dt>ARM</dt><dd>Adjustable-Rate Mortgage — a loan where the interest rate can change over time.</dd>
          <dt>Collateral</dt><dd>The property you're buying, which secures the loan.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Understand the difference between fixed and adjustable rates",
      "Research current mortgage interest rates",
      "Compare 15-year vs 30-year loan costs",
      "Determine which mortgage type fits your situation",
      "Learn what PITI means and estimate your monthly payment"
    ],
    quiz: [
      {
        question: "What does PITI stand for in a mortgage payment?",
        options: ["Price, Interest, Tax, Insurance", "Principal, Interest, Taxes, Insurance", "Payment, Interest, Terms, Income", "Principal, Index, Tax, Indemnity"],
        correct: 1,
        explanation: "PITI stands for Principal, Interest, Taxes, and Insurance — the four components of a typical mortgage payment."
      },
      {
        question: "What happens with an Adjustable-Rate Mortgage (ARM)?",
        options: ["The rate never changes", "The rate starts low then can change after an initial period", "You adjust your own rate annually", "The rate decreases each year"],
        correct: 1,
        explanation: "An ARM starts with a lower fixed rate for an initial period, then adjusts periodically based on market rates."
      },
      {
        question: "Which mortgage type allows 0% down payment for eligible veterans?",
        options: ["FHA", "Conventional", "VA", "USDA"],
        correct: 2,
        explanation: "VA loans, backed by the Department of Veterans Affairs, offer 0% down payment and no PMI for eligible veterans and active military."
      },
      {
        question: "With a 30-year loan, what is true about your early payments?",
        options: ["Most goes toward principal", "Most goes toward interest", "It's split evenly between principal and interest", "All of it goes toward insurance"],
        correct: 1,
        explanation: "Due to amortization, early payments are mostly interest. Over time, the balance shifts so more goes to principal."
      }
    ]
  },
  {
    id: 3,
    title: "Getting Pre-Approved",
    icon: "✅",
    description: "Learn why pre-approval matters, what documents you need, and how the process works.",
    content: `
      <h2>✅ Getting Pre-Approved</h2>
      <p>Before you start house hunting, getting <strong>pre-approved</strong> for a mortgage tells you exactly how much you can borrow — and shows sellers you're a serious buyer.</p>

      <div class="info-card">
        <h3>🔄 Pre-Qualification vs. Pre-Approval</h3>
        <p><strong>Pre-Qualification:</strong> A quick, informal estimate of what you might afford. Based on self-reported info. Not verified.</p>
        <p><strong>Pre-Approval:</strong> A formal process where the lender verifies your finances and issues a letter stating how much they'll lend you.</p>
        <p>⚠️ <em>Sellers take pre-approval letters seriously. Pre-qualification letters carry much less weight.</em></p>
      </div>

      <div class="info-card">
        <h3>📄 Documents You'll Need</h3>
        <ul>
          <li>✓ Last 2 years of tax returns</li>
          <li>✓ Recent pay stubs (last 30 days)</li>
          <li>✓ Last 2 months of bank statements</li>
          <li>✓ W-2 forms from the past 2 years</li>
          <li>✓ Photo ID (driver's license or passport)</li>
          <li>✓ List of debts and assets</li>
          <li>✓ Employment verification letter</li>
        </ul>
        <p>💡 <em>Self-employed? You may need profit & loss statements, 1099 forms, and business tax returns.</em></p>
      </div>

      <div class="info-card">
        <h3>⏰ How Long Does Pre-Approval Take?</h3>
        <p>Typically <strong>1–3 business days</strong> once you've submitted all documents. Some lenders offer same-day pre-approval.</p>
        <p>A pre-approval letter is usually valid for <strong>60–90 days</strong>. After that, you'll need to renew it.</p>
      </div>

      <div class="info-card">
        <h3>⚠️ Things to Avoid After Pre-Approval</h3>
        <ul>
          <li>🚫 Don't change jobs</li>
          <li>🚫 Don't make large purchases (car, furniture)</li>
          <li>🚫 Don't open new credit accounts</li>
          <li>🚫 Don't co-sign loans for anyone</li>
          <li>🚫 Don't move money between accounts without documentation</li>
        </ul>
        <p>Any of these can change your financial profile and jeopardize your approval.</p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Pre-Qualification</dt><dd>An informal, unverified estimate of your borrowing capacity.</dd>
          <dt>Pre-Approval</dt><dd>A formal, verified commitment from a lender stating how much they'll lend you.</dd>
          <dt>Pre-Approval Letter</dt><dd>A document from your lender to show sellers you're a qualified buyer.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Gather tax returns from the last 2 years",
      "Collect recent pay stubs and bank statements",
      "Research and compare at least 3 lenders",
      "Apply for pre-approval",
      "Receive your pre-approval letter",
      "Avoid major financial changes after pre-approval"
    ],
    quiz: [
      {
        question: "What is the key difference between pre-qualification and pre-approval?",
        options: ["They are the same thing", "Pre-approval is verified by the lender; pre-qualification is not", "Pre-qualification costs more", "Pre-approval is only for FHA loans"],
        correct: 1,
        explanation: "Pre-approval involves the lender verifying your financial information, making it a formal commitment. Pre-qualification is just an informal estimate."
      },
      {
        question: "How long is a pre-approval letter typically valid?",
        options: ["30 days", "60–90 days", "1 year", "Indefinitely"],
        correct: 1,
        explanation: "Pre-approval letters are typically valid for 60–90 days. After that, you'll need to renew since your financial situation may have changed."
      },
      {
        question: "Which should you AVOID doing after getting pre-approved?",
        options: ["Continuing to save money", "Making a large purchase like a car", "Looking at homes online", "Talking to a real estate agent"],
        correct: 1,
        explanation: "Making large purchases after pre-approval can change your debt-to-income ratio and jeopardize your mortgage approval."
      }
    ]
  },
  {
    id: 4,
    title: "Building Your Team",
    icon: "👥",
    description: "Learn who the key professionals are and how to choose the right real estate agent, lender, and more.",
    content: `
      <h2>👥 Building Your Team</h2>
      <p>Buying a home is a team effort. You'll work with several professionals, and choosing the right ones can save you thousands of dollars and a lot of stress.</p>

      <div class="info-card">
        <h3>🏠 Real Estate Agent (Buyer's Agent)</h3>
        <p>Your agent represents <strong>your</strong> interests throughout the process. They help you find homes, negotiate offers, and navigate paperwork.</p>
        <ul>
          <li>A <strong>buyer's agent</strong> typically costs you nothing — the seller pays their commission</li>
          <li>Look for agents with local expertise in your target area</li>
          <li>Ask for references and check online reviews</li>
          <li>Interview at least 2–3 agents before choosing</li>
        </ul>
        <p>💡 <em>Don't use the seller's agent (called "dual agency") — they can't fully represent both sides.</em></p>
      </div>

      <div class="info-card">
        <h3>💳 Mortgage Lender / Loan Officer</h3>
        <p>Your lender provides the mortgage. Compare offers from multiple lenders — even a 0.25% rate difference can save you tens of thousands over the life of the loan.</p>
        <ul>
          <li><strong>Banks:</strong> Traditional, may offer discounts for existing customers</li>
          <li><strong>Credit Unions:</strong> Often lower rates and fees</li>
          <li><strong>Mortgage Brokers:</strong> Shop multiple lenders on your behalf</li>
          <li><strong>Online Lenders:</strong> Convenient, often competitive rates</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>⚖️ Real Estate Attorney</h3>
        <p>In some states, an attorney is <strong>required</strong> for real estate transactions. Even where optional, they can protect you by reviewing contracts and handling title issues.</p>
      </div>

      <div class="info-card">
        <h3>🔍 Home Inspector</h3>
        <p>A home inspector examines the property for defects. Your agent can recommend inspectors, but you should choose one who is <strong>licensed and independent</strong>.</p>
        <p>Cost: Typically $300–$500 depending on home size and location.</p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Buyer's Agent</dt><dd>A real estate agent who represents the buyer's interests.</dd>
          <dt>Dual Agency</dt><dd>When one agent represents both buyer and seller — generally not recommended.</dd>
          <dt>Mortgage Broker</dt><dd>A professional who shops multiple lenders to find you the best rate.</dd>
          <dt>Title Company</dt><dd>Ensures the property has a clear title (no legal claims against it).</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Interview at least 2–3 real estate agents",
      "Choose a buyer's agent you trust",
      "Get mortgage quotes from at least 3 lenders",
      "Find out if your state requires a real estate attorney",
      "Ask your agent for home inspector recommendations",
      "Understand who pays for what (commissions, fees)"
    ],
    quiz: [
      {
        question: "Who typically pays the buyer's agent commission?",
        options: ["The buyer", "The seller", "Both split it", "The lender"],
        correct: 1,
        explanation: "Traditionally, the seller pays the commission for both the listing agent and the buyer's agent, though this can vary by market and agreement."
      },
      {
        question: "What is 'dual agency'?",
        options: ["Having two buyer's agents", "When one agent represents both buyer and seller", "Using two different lenders", "Having both a broker and an agent"],
        correct: 1,
        explanation: "Dual agency occurs when a single agent represents both the buyer and seller. It's generally not recommended because the agent can't fully advocate for both parties."
      },
      {
        question: "Why should you get mortgage quotes from multiple lenders?",
        options: ["It's legally required", "Even small rate differences save thousands over the loan", "Each lender covers different costs", "You need backup in case one denies you"],
        correct: 1,
        explanation: "Even a 0.25% difference in interest rate can save you tens of thousands of dollars over the life of a 30-year mortgage."
      }
    ]
  },
  {
    id: 5,
    title: "House Hunting",
    icon: "🔍",
    description: "How to search for homes effectively, what to look for, and red flags to watch out for.",
    content: `
      <h2>🔍 House Hunting</h2>
      <p>Now the fun part! But smart house hunting means knowing what you want, staying within budget, and spotting potential problems.</p>

      <div class="info-card">
        <h3>📝 Create Your Must-Have List</h3>
        <p>Before you start looking, separate your priorities:</p>
        <ul>
          <li><strong>Must-Haves:</strong> Non-negotiables (e.g., 3 bedrooms, good school district, garage)</li>
          <li><strong>Nice-to-Haves:</strong> Preferred but flexible (e.g., finished basement, new kitchen)</li>
          <li><strong>Deal-Breakers:</strong> Instant no's (e.g., busy highway, flood zone)</li>
        </ul>
        <p>💡 <em>Be realistic — you probably won't find a home that checks every box. Focus on what matters most.</em></p>
      </div>

      <div class="info-card">
        <h3>🌐 Where to Search</h3>
        <ul>
          <li><strong>MLS listings</strong> through your agent (most comprehensive)</li>
          <li>Zillow, Redfin, Realtor.com for browsing</li>
          <li>Drive through target neighborhoods</li>
          <li>Attend open houses — even before you're ready to buy</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🏠 What to Look For During Showings</h3>
        <ul>
          <li>Water stains on ceilings or walls (potential leaks)</li>
          <li>Cracks in foundation or walls</li>
          <li>Age and condition of roof, HVAC, and water heater</li>
          <li>Natural light and layout flow</li>
          <li>Storage space</li>
          <li>Neighborhood noise levels and traffic</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🚩 Red Flags</h3>
        <ul>
          <li>Strong odors (may be covering mold or pets)</li>
          <li>Fresh paint only in certain areas (hiding damage?)</li>
          <li>Doors or windows that don't close properly (foundation issues)</li>
          <li>Signs of pest damage</li>
          <li>Seller refusing to allow inspection</li>
        </ul>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>MLS</dt><dd>Multiple Listing Service — the database agents use to list and find properties.</dd>
          <dt>Open House</dt><dd>A scheduled time when a home is open for public viewing without appointment.</dd>
          <dt>Comparable Sales (Comps)</dt><dd>Recent sales of similar homes nearby, used to gauge fair market value.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Create your must-have vs. nice-to-have list",
      "Set up alerts on Zillow/Redfin for your criteria",
      "Visit at least 5–10 homes before making an offer",
      "Take photos and notes at each showing",
      "Research neighborhoods (schools, crime, commute)",
      "Drive by properties at different times of day",
      "Attend at least one open house"
    ],
    quiz: [
      {
        question: "What should you create before starting your home search?",
        options: ["A budget spreadsheet only", "A must-have vs. nice-to-have priority list", "A list of real estate agents", "A moving plan"],
        correct: 1,
        explanation: "Creating a priority list of must-haves, nice-to-haves, and deal-breakers helps you search efficiently and make decisions without being overwhelmed."
      },
      {
        question: "What does MLS stand for?",
        options: ["Mortgage Lending Service", "Multiple Listing Service", "Market Listing System", "Mutual Loan Standard"],
        correct: 1,
        explanation: "MLS stands for Multiple Listing Service — the comprehensive database that real estate agents use to list and search properties."
      },
      {
        question: "Which of these is a red flag during a home showing?",
        options: ["A freshly mowed lawn", "Strong odors throughout the home", "Updated kitchen appliances", "Lots of natural light"],
        correct: 1,
        explanation: "Strong odors can indicate mold, pet damage, or other issues the seller might be trying to cover up."
      }
    ]
  },
  {
    id: 6,
    title: "Making an Offer",
    icon: "📝",
    description: "Learn how to craft a competitive offer, what contingencies to include, and how negotiations work.",
    content: `
      <h2>📝 Making an Offer</h2>
      <p>You found a home you love — now it's time to make an offer. This is where strategy matters. Your agent will help, but you should understand what's happening.</p>

      <div class="info-card">
        <h3>💲 Determining Your Offer Price</h3>
        <p>Your agent will run a <strong>Comparative Market Analysis (CMA)</strong> — comparing recent sales of similar homes in the area to determine fair value.</p>
        <ul>
          <li>In a <strong>buyer's market</strong> (more supply than demand): You may offer below asking price</li>
          <li>In a <strong>seller's market</strong> (high demand, low supply): You may need to offer at or above asking</li>
          <li>Consider days on market — homes that have sat longer may be more negotiable</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🔒 Earnest Money Deposit</h3>
        <p><strong>Earnest money</strong> is a good-faith deposit showing you're serious about buying. Typically <strong>1–3% of the purchase price</strong>.</p>
        <p>This money goes into an escrow account and is applied to your closing costs or down payment if the deal goes through.</p>
        <p>⚠️ <em>You can lose your earnest money if you back out without a valid contingency.</em></p>
      </div>

      <div class="info-card">
        <h3>🛡️ Contingencies (Your Safety Net)</h3>
        <p>Contingencies are conditions that must be met for the sale to proceed. Common ones:</p>
        <ul>
          <li><strong>Inspection contingency:</strong> You can back out if the inspection reveals major issues</li>
          <li><strong>Financing contingency:</strong> Protects you if your mortgage falls through</li>
          <li><strong>Appraisal contingency:</strong> Protects you if the home appraises below offer price</li>
          <li><strong>Home sale contingency:</strong> If you need to sell your current home first</li>
        </ul>
        <p>💡 <em>In competitive markets, buyers sometimes waive contingencies to strengthen their offer — but this is risky.</em></p>
      </div>

      <div class="info-card">
        <h3>🤝 The Negotiation Process</h3>
        <p>After you submit your offer, the seller can:</p>
        <ul>
          <li><strong>Accept</strong> — Great! You're under contract</li>
          <li><strong>Reject</strong> — You can submit a new offer or move on</li>
          <li><strong>Counter</strong> — They propose different terms. You can accept, reject, or counter back</li>
        </ul>
        <p>Negotiations might cover price, closing date, repairs, appliances, and more.</p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>CMA</dt><dd>Comparative Market Analysis — used to determine a fair offer price based on similar recent sales.</dd>
          <dt>Earnest Money</dt><dd>A good-faith deposit (1–3% of price) showing you're serious about the purchase.</dd>
          <dt>Contingency</dt><dd>A condition in the contract that must be met for the sale to proceed.</dd>
          <dt>Under Contract</dt><dd>When both buyer and seller have accepted the terms of the offer.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Review comparable sales (CMA) with your agent",
      "Decide on your offer price and strategy",
      "Determine your earnest money amount",
      "Decide which contingencies to include",
      "Submit your written offer through your agent",
      "Negotiate terms if the seller counters",
      "Sign the purchase agreement when accepted"
    ],
    quiz: [
      {
        question: "What is earnest money?",
        options: ["The down payment", "A good-faith deposit showing you're serious about buying", "The agent's commission", "A fee paid to the title company"],
        correct: 1,
        explanation: "Earnest money is a deposit (typically 1–3% of the purchase price) that shows the seller you're a serious buyer. It's held in escrow."
      },
      {
        question: "What protects you if the home inspection reveals major problems?",
        options: ["Appraisal contingency", "Financing contingency", "Inspection contingency", "Home sale contingency"],
        correct: 2,
        explanation: "An inspection contingency allows you to back out of the deal (or negotiate repairs) if the home inspection reveals significant issues."
      },
      {
        question: "In a seller's market, you might need to:",
        options: ["Offer well below asking price", "Offer at or above asking price", "Skip the pre-approval", "Wait 6 months"],
        correct: 1,
        explanation: "In a seller's market with high demand and low supply, competitive offers often need to be at or above the asking price."
      }
    ]
  },
  {
    id: 7,
    title: "Home Inspection",
    icon: "🔧",
    description: "What happens during a home inspection, what to expect, and how to handle the results.",
    content: `
      <h2>🔧 Home Inspection</h2>
      <p>The home inspection is one of the most important steps. A qualified inspector examines the property to find problems you might not notice.</p>

      <div class="info-card">
        <h3>🔎 What Gets Inspected</h3>
        <ul>
          <li><strong>Foundation & Structure:</strong> Cracks, settling, structural integrity</li>
          <li><strong>Roof:</strong> Age, condition, missing shingles, leaks</li>
          <li><strong>Plumbing:</strong> Pipes, water pressure, water heater, leaks</li>
          <li><strong>Electrical:</strong> Wiring, outlets, breaker panel, safety</li>
          <li><strong>HVAC:</strong> Heating and cooling systems, age, condition</li>
          <li><strong>Windows & Doors:</strong> Seals, operation, drafts</li>
          <li><strong>Attic & Insulation:</strong> Ventilation, insulation quality</li>
          <li><strong>Exterior:</strong> Siding, grading, drainage, driveways</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>📊 The Inspection Report</h3>
        <p>You'll receive a detailed report (often 30–50 pages) categorizing issues as:</p>
        <ul>
          <li><strong>Safety hazards:</strong> Must be addressed (e.g., mold, electrical issues)</li>
          <li><strong>Major defects:</strong> Expensive repairs (e.g., roof replacement, foundation work)</li>
          <li><strong>Minor issues:</strong> Cosmetic or routine maintenance items</li>
        </ul>
        <p>💡 <em>No home is perfect. Focus on major issues, not every small item.</em></p>
      </div>

      <div class="info-card">
        <h3>🤝 After the Inspection</h3>
        <p>Based on the report, you can:</p>
        <ul>
          <li><strong>Accept as-is:</strong> Proceed with the purchase</li>
          <li><strong>Request repairs:</strong> Ask the seller to fix specific issues</li>
          <li><strong>Negotiate a credit:</strong> Ask for a price reduction instead of repairs</li>
          <li><strong>Walk away:</strong> If issues are too severe (if you have an inspection contingency)</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🧪 Specialty Inspections</h3>
        <p>The general inspection may not cover everything. Consider additional inspections for:</p>
        <ul>
          <li>Radon testing</li>
          <li>Termite/pest inspection</li>
          <li>Sewer line inspection</li>
          <li>Mold testing</li>
          <li>Lead paint (homes built before 1978)</li>
        </ul>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Home Inspection</dt><dd>A professional examination of a home's condition, typically lasting 2–4 hours.</dd>
          <dt>Repair Request</dt><dd>A formal request to the seller to fix issues found during inspection.</dd>
          <dt>Seller Credit</dt><dd>A price reduction or credit at closing instead of the seller making repairs.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Hire a licensed, independent home inspector",
      "Attend the inspection in person if possible",
      "Review the inspection report thoroughly",
      "Prioritize safety hazards and major defects",
      "Decide: request repairs, negotiate credit, or accept as-is",
      "Consider specialty inspections if needed (radon, pests, etc.)",
      "Submit repair requests within your contingency deadline"
    ],
    quiz: [
      {
        question: "How long does a typical home inspection take?",
        options: ["30 minutes", "2–4 hours", "A full day", "1 week"],
        correct: 1,
        explanation: "A standard home inspection typically takes 2–4 hours, depending on the size and condition of the home."
      },
      {
        question: "What should you focus on in the inspection report?",
        options: ["Every single item listed", "Only cosmetic issues", "Safety hazards and major defects", "Only items that affect curb appeal"],
        correct: 2,
        explanation: "Focus on safety hazards and major defects — these are the items that could be expensive or dangerous. Minor cosmetic issues are normal in any home."
      },
      {
        question: "What is a 'seller credit' in the context of inspection negotiations?",
        options: ["The seller's credit score", "A price reduction instead of making repairs", "A loan from the seller", "The seller's mortgage balance"],
        correct: 1,
        explanation: "A seller credit is when the seller reduces the price or provides a credit at closing so the buyer can handle repairs themselves, instead of the seller making repairs."
      }
    ]
  },
  {
    id: 8,
    title: "Finalizing Your Mortgage",
    icon: "📋",
    description: "From locking your rate to the final approval — what happens between offer and closing.",
    content: `
      <h2>📋 Finalizing Your Mortgage</h2>
      <p>Once your offer is accepted, the clock starts ticking. Your lender will process your full mortgage application and do their own due diligence.</p>

      <div class="info-card">
        <h3>🔒 Locking Your Interest Rate</h3>
        <p>A <strong>rate lock</strong> guarantees your interest rate for a specific period (usually 30–60 days). This protects you if rates rise before closing.</p>
        <ul>
          <li>Lock too early and it might expire before closing</li>
          <li>Lock too late and rates might go up</li>
          <li>Your lender will advise on timing</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>📑 The Loan Estimate & Closing Disclosure</h3>
        <p>You'll receive two important documents:</p>
        <ul>
          <li><strong>Loan Estimate (LE):</strong> Within 3 days of applying — shows estimated rates, payments, and closing costs</li>
          <li><strong>Closing Disclosure (CD):</strong> At least 3 days before closing — shows final terms and costs</li>
        </ul>
        <p>⚠️ <em>Compare these two documents carefully. If anything changed significantly, ask your lender why.</em></p>
      </div>

      <div class="info-card">
        <h3>🏠 The Appraisal</h3>
        <p>Your lender orders an <strong>appraisal</strong> — an independent assessment of the home's market value. The lender wants to make sure they're not lending more than the home is worth.</p>
        <p>If the appraisal comes in <strong>lower than your offer price</strong>, you have options:</p>
        <ul>
          <li>Negotiate a lower price with the seller</li>
          <li>Pay the difference in cash</li>
          <li>Challenge the appraisal</li>
          <li>Walk away (if you have an appraisal contingency)</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🧾 Underwriting</h3>
        <p><strong>Underwriting</strong> is when the lender's team thoroughly reviews your application, finances, and the property. They may request additional documents.</p>
        <p>Common requests: Updated bank statements, letter of explanation for large deposits, proof of insurance.</p>
        <p>Results: <strong>Approved</strong>, <strong>Approved with conditions</strong>, or <strong>Denied</strong>.</p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Rate Lock</dt><dd>A guarantee that your interest rate won't change for a specified period.</dd>
          <dt>Loan Estimate</dt><dd>A standardized document showing estimated loan terms, payments, and closing costs.</dd>
          <dt>Closing Disclosure</dt><dd>The final version of your loan terms, delivered at least 3 days before closing.</dd>
          <dt>Underwriting</dt><dd>The lender's thorough review process to determine if you qualify for the loan.</dd>
          <dt>Appraisal</dt><dd>An independent assessment of the home's market value ordered by the lender.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Discuss rate lock timing with your lender",
      "Lock your interest rate",
      "Review your Loan Estimate carefully",
      "Respond promptly to any underwriting requests",
      "Schedule and attend the appraisal",
      "Review your Closing Disclosure and compare to Loan Estimate",
      "Get final mortgage approval ('clear to close')"
    ],
    quiz: [
      {
        question: "What does a rate lock do?",
        options: ["Locks you into using a specific lender", "Guarantees your interest rate for a set period", "Prevents you from refinancing", "Locks the home price"],
        correct: 1,
        explanation: "A rate lock guarantees your interest rate won't change for a specified period (usually 30–60 days), protecting you from rate increases before closing."
      },
      {
        question: "When must you receive the Closing Disclosure?",
        options: ["At closing", "At least 3 days before closing", "1 week before closing", "30 days before closing"],
        correct: 1,
        explanation: "By law, you must receive the Closing Disclosure at least 3 business days before closing, giving you time to review the final terms."
      },
      {
        question: "What happens if the appraisal comes in lower than your offer price?",
        options: ["The deal automatically cancels", "You must pay the full offer price regardless", "You can negotiate, pay the difference, or walk away", "The lender covers the difference"],
        correct: 2,
        explanation: "If the appraisal is low, you can negotiate a lower price, pay the difference in cash, challenge the appraisal, or walk away if you have an appraisal contingency."
      }
    ]
  },
  {
    id: 9,
    title: "Closing Day",
    icon: "🎉",
    description: "What to expect on closing day — the paperwork, the costs, and getting the keys.",
    content: `
      <h2>🎉 Closing Day</h2>
      <p>Closing day is when the property officially becomes yours. There's a lot of paperwork, but your attorney or title agent will guide you through it.</p>

      <div class="info-card">
        <h3>🏠 The Final Walk-Through</h3>
        <p>Before closing, you'll do a <strong>final walk-through</strong> of the property (usually 24–48 hours before). You're checking that:</p>
        <ul>
          <li>Agreed-upon repairs were completed</li>
          <li>No new damage has occurred</li>
          <li>All fixtures and appliances are in place</li>
          <li>The home is in the condition you expected</li>
        </ul>
        <p>⚠️ <em>If something is wrong, do NOT close until it's resolved.</em></p>
      </div>

      <div class="info-card">
        <h3>📝 Documents You'll Sign</h3>
        <p>Expect to sign a lot of paperwork (plan for 1–2 hours). Key documents include:</p>
        <ul>
          <li><strong>Closing Disclosure:</strong> Final loan terms and costs</li>
          <li><strong>Promissory Note:</strong> Your promise to repay the loan</li>
          <li><strong>Deed of Trust / Mortgage:</strong> Gives the lender a lien on the property</li>
          <li><strong>Title documents:</strong> Transfer of ownership</li>
          <li><strong>Escrow documents:</strong> For tax and insurance payments</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>💰 What You'll Pay at Closing</h3>
        <p>You'll bring a <strong>cashier's check or wire transfer</strong> for:</p>
        <ul>
          <li>Down payment (minus earnest money already paid)</li>
          <li>Closing costs (lender fees, title fees, taxes, insurance)</li>
          <li>Prepaid items (homeowner's insurance, property tax prorations)</li>
        </ul>
        <p>Your lender will provide the exact amount via the Closing Disclosure.</p>
        <p>⚠️ <em>Wire fraud is common in real estate! Always verify wiring instructions directly with your title company by phone.</em></p>
      </div>

      <div class="info-card">
        <h3>🔑 Getting the Keys</h3>
        <p>After all documents are signed and funds are transferred, you'll receive the keys. In some areas, there may be a delay for the county to record the deed.</p>
        <p>🎊 <strong>Congratulations — you're a homeowner!</strong></p>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Final Walk-Through</dt><dd>A last check of the property before closing to ensure it's in expected condition.</dd>
          <dt>Promissory Note</dt><dd>A legal document where you promise to repay the mortgage loan.</dd>
          <dt>Deed</dt><dd>The legal document that transfers property ownership to you.</dd>
          <dt>Recording</dt><dd>When the county officially records the change of ownership.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Schedule and complete the final walk-through",
      "Review the Closing Disclosure one more time",
      "Get a cashier's check or arrange wire transfer for closing costs",
      "Verify wire transfer instructions by phone (fraud prevention!)",
      "Bring valid photo ID to closing",
      "Sign all closing documents",
      "Receive the keys to your new home! 🔑"
    ],
    quiz: [
      {
        question: "When should you do the final walk-through?",
        options: ["A month before closing", "24–48 hours before closing", "After closing", "It's optional and not needed"],
        correct: 1,
        explanation: "The final walk-through typically happens 24–48 hours before closing. It's your last chance to verify the home's condition before taking ownership."
      },
      {
        question: "Why is it critical to verify wire transfer instructions by phone?",
        options: ["To check the amount", "Wire fraud is common in real estate", "Banks require it by law", "To speed up the process"],
        correct: 1,
        explanation: "Wire fraud is a serious risk in real estate. Scammers impersonate title companies via email and send fake wiring instructions. Always verify by phone using a known number."
      },
      {
        question: "What document is your legal promise to repay the mortgage?",
        options: ["The deed", "The Closing Disclosure", "The Promissory Note", "The title insurance policy"],
        correct: 2,
        explanation: "The Promissory Note is the legal document in which you promise to repay the mortgage loan under the specified terms."
      }
    ]
  },
  {
    id: 10,
    title: "Post-Purchase Essentials",
    icon: "🏡",
    description: "What to do after you get the keys — from maintenance to building equity.",
    content: `
      <h2>🏡 Post-Purchase Essentials</h2>
      <p>Congratulations, homeowner! But buying the home is just the beginning. Here's what to focus on in your first year and beyond.</p>

      <div class="info-card">
        <h3>📋 Immediate To-Dos</h3>
        <ul>
          <li><strong>Change the locks</strong> — You don't know who has copies of the old keys</li>
          <li><strong>Set up utilities</strong> — Electric, gas, water, internet, trash</li>
          <li><strong>Update your address</strong> — USPS, DMV, bank, employer, subscriptions</li>
          <li><strong>File your homestead exemption</strong> — Can reduce property taxes (check your state)</li>
          <li><strong>Review your homeowner's insurance</strong> — Make sure coverage is adequate</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🔧 Home Maintenance</h3>
        <p>Regular maintenance prevents expensive repairs. Set reminders for:</p>
        <ul>
          <li><strong>Monthly:</strong> Check HVAC filters, test smoke detectors</li>
          <li><strong>Quarterly:</strong> Inspect caulking, clean gutters, check for leaks</li>
          <li><strong>Annually:</strong> Service HVAC, inspect roof, flush water heater</li>
          <li><strong>As needed:</strong> Touch up paint, fix minor issues promptly</li>
        </ul>
        <p>💡 <em>Budget 1–2% of your home's value annually for maintenance and repairs.</em></p>
      </div>

      <div class="info-card">
        <h3>📈 Building Equity</h3>
        <p><strong>Equity</strong> is the portion of your home you actually own (value minus remaining mortgage). You build equity by:</p>
        <ul>
          <li>Making your monthly mortgage payments (principal portion)</li>
          <li>Making extra payments toward principal</li>
          <li>Home value appreciation over time</li>
          <li>Home improvements that increase value</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>💡 Understanding Refinancing</h3>
        <p><strong>Refinancing</strong> means replacing your current mortgage with a new one — usually to get a lower rate or different terms.</p>
        <p>Consider refinancing when:</p>
        <ul>
          <li>Rates drop 0.5–1% below your current rate</li>
          <li>You want to switch from ARM to fixed-rate</li>
          <li>You want to shorten your loan term</li>
          <li>You need to remove PMI</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>🧾 Tax Benefits of Homeownership</h3>
        <ul>
          <li><strong>Mortgage interest deduction</strong> — Deduct interest paid on your mortgage</li>
          <li><strong>Property tax deduction</strong> — Deduct property taxes (up to $10,000)</li>
          <li><strong>Capital gains exclusion</strong> — Exclude up to $250K ($500K for couples) in profit when selling</li>
          <li><strong>Home office deduction</strong> — If you work from home (certain qualifications)</li>
        </ul>
      </div>

      <div class="key-terms">
        <h3>📖 Key Terms</h3>
        <dl>
          <dt>Equity</dt><dd>The portion of your home's value that you own outright (home value minus remaining mortgage).</dd>
          <dt>Refinancing</dt><dd>Replacing your current mortgage with a new one, typically for better terms.</dd>
          <dt>Homestead Exemption</dt><dd>A tax benefit that reduces the taxable value of your primary residence.</dd>
          <dt>Capital Gains</dt><dd>Profit from selling your home — partially excluded from taxes for primary residences.</dd>
        </dl>
      </div>
    `,
    checklist: [
      "Change all locks on the property",
      "Set up all utilities in your name",
      "Update your address everywhere",
      "File for homestead exemption (if applicable)",
      "Create a home maintenance schedule",
      "Set up an emergency fund for home repairs",
      "Save all home-related documents and receipts",
      "Learn your home's systems (HVAC, water shutoff, breaker box)"
    ],
    quiz: [
      {
        question: "What should you budget annually for home maintenance?",
        options: ["Nothing — the builder covers it", "0.1–0.5% of home value", "1–2% of home value", "10% of your income"],
        correct: 2,
        explanation: "Financial experts recommend budgeting 1–2% of your home's value annually for maintenance and repairs."
      },
      {
        question: "What is home equity?",
        options: ["Your monthly payment amount", "The original purchase price", "The portion of your home's value you own (value minus mortgage)", "Your property tax rate"],
        correct: 2,
        explanation: "Equity is the difference between your home's current market value and what you still owe on the mortgage. It represents your ownership stake."
      },
      {
        question: "When might you consider refinancing?",
        options: ["Immediately after buying", "When rates drop 0.5–1% below your current rate", "Every year regardless of rates", "Only when selling the home"],
        correct: 1,
        explanation: "Refinancing makes sense when rates have dropped significantly (0.5–1% or more) below your current rate, as the savings can outweigh the costs of refinancing."
      },
      {
        question: "What is the first thing you should do when you get the keys?",
        options: ["Paint every room", "Change the locks", "Remodel the kitchen", "Plant a garden"],
        correct: 1,
        explanation: "Changing the locks is a top priority for security — you don't know who might have copies of the existing keys."
      }
    ]
  }
];

const LEVELS = [
  { name: "Dreamer", icon: "🌟", minXP: 0 },
  { name: "Explorer", icon: "🔍", minXP: 50 },
  { name: "Planner", icon: "📋", minXP: 150 },
  { name: "Deal Maker", icon: "🤝", minXP: 300 },
  { name: "Homeowner", icon: "🏠", minXP: 500 }
];

const BADGES = [
  { id: "first_steps", name: "First Steps", icon: "👣", description: "Complete your first chapter", condition: (s) => s.chaptersCompleted.length >= 1 },
  { id: "quiz_whiz", name: "Quiz Whiz", icon: "🧠", description: "Score 100% on any quiz", condition: (s) => s.perfectQuizzes >= 1 },
  { id: "finance_guru", name: "Finance Guru", icon: "💎", description: "Complete chapters 1 & 2 with perfect quizzes", condition: (s) => s.chapterQuizPerfect.includes(1) && s.chapterQuizPerfect.includes(2) },
  { id: "halfway_there", name: "Halfway There", icon: "⛰️", description: "Complete 5 chapters", condition: (s) => s.chaptersCompleted.length >= 5 },
  { id: "perfect_streak", name: "Perfect Streak", icon: "🔥", description: "Score 100% on 3 quizzes in a row", condition: (s) => s.perfectStreak >= 3 },
  { id: "checklist_champ", name: "Checklist Champion", icon: "✅", description: "Complete all checklist items in any chapter", condition: (s) => s.fullChecklists >= 1 },
  { id: "ready_to_buy", name: "Ready to Buy", icon: "🏆", description: "Complete all 10 chapters", condition: (s) => s.chaptersCompleted.length >= 10 }
];

const XP_VALUES = {
  chapterRead: 10,
  quizCorrect: 5,
  quizBonus: 10,
  checklistItem: 3
};
