import React from "react";

interface StudyDiagramProps {
  diagramId: string;
}

export const StudyDiagram: React.FC<StudyDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case "marketing-environment":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 250" className="diagram-svg" role="img" aria-label="Marketing Environment layers: Internal, Micro, and Macro">
            <rect x="14" y="14" width="612" height="222" rx="16" fill="#F4F0E8" stroke="#D8D0C2" strokeWidth="1.5" />
            <text x="32" y="40" className="svg-kicker">MACRO ENVIRONMENT (BROAD · 6 FORCES)</text>
            <text x="32" y="60" className="svg-caption">Demographic · Economic · Physical · Technological · Political-Legal · Social-Cultural</text>

            <rect x="44" y="76" width="552" height="142" rx="14" fill="#EBF2EE" stroke="#9FC1B4" strokeWidth="1.5" />
            <text x="64" y="102" className="svg-kicker" fill="#1F5E4B">MICRO ENVIRONMENT (TASK · DIRECT IMPACT)</text>
            <text x="64" y="122" className="svg-caption">Suppliers · Market Intermediaries · Partners · Customers · Competitors · Public</text>

            <rect x="96" y="138" width="448" height="64" rx="12" fill="#1F5E4B" />
            <text x="320" y="165" textAnchor="middle" className="svg-title-light">INTERNAL ENVIRONMENT (CONTROLLABLE)</text>
            <text x="320" y="186" textAnchor="middle" className="svg-sub-light">Five Ms: Men · Money · Machinery · Materials · Markets</text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 1.1 — Layered Marketing Environment (Controllable Internal 5 Ms inside Micro &amp; Macro External Forces)
          </figcaption>
        </figure>
      );

    case "holistic-marketing":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 240" className="diagram-svg" role="img" aria-label="Four pillars of Holistic Marketing">
            <rect x="16" y="16" width="220" height="86" rx="12" fill="#FFFFFF" stroke="#C8D6CE" strokeWidth="1.5" />
            <text x="32" y="46" className="svg-node-title">Relationship Marketing</text>
            <text x="32" y="66" className="svg-caption">Long-term loyalty &amp; word of mouth</text>

            <rect x="404" y="16" width="220" height="86" rx="12" fill="#FFFFFF" stroke="#C8D6CE" strokeWidth="1.5" />
            <text x="420" y="46" className="svg-node-title">Integrated Marketing</text>
            <text x="420" y="66" className="svg-caption">Unified ads, PR, sales &amp; digital</text>

            <rect x="16" y="138" width="220" height="86" rx="12" fill="#FFFFFF" stroke="#C8D6CE" strokeWidth="1.5" />
            <text x="32" y="168" className="svg-node-title">Internal Marketing</text>
            <text x="32" y="188" className="svg-caption">Employees aligned as internal customers</text>

            <rect x="404" y="138" width="220" height="86" rx="12" fill="#FFFFFF" stroke="#C8D6CE" strokeWidth="1.5" />
            <text x="420" y="168" className="svg-node-title">Socially Responsible</text>
            <text x="420" y="188" className="svg-caption">Ethics &amp; community welfare</text>

            <line x1="236" y1="60" x2="275" y2="95" stroke="#B8532A" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="404" y1="60" x2="365" y2="95" stroke="#B8532A" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="236" y1="180" x2="275" y2="145" stroke="#B8532A" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="404" y1="180" x2="365" y2="145" stroke="#B8532A" strokeWidth="2" strokeDasharray="4 3" />

            <circle cx="320" cy="120" r="56" fill="#1F5E4B" />
            <text x="320" y="114" textAnchor="middle" className="svg-title-light">HOLISTIC</text>
            <text x="320" y="133" textAnchor="middle" className="svg-sub-light">Customer Experience</text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 1.2 — Four Integrated Components of Holistic Marketing
          </figcaption>
        </figure>
      );

    case "societal-marketing":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 245" className="diagram-svg" role="img" aria-label="Societal Marketing Concept Triangle">
            <polygon points="320,42 155,202 485,202" fill="#EBF2EE" stroke="#1F5E4B" strokeWidth="2.5" />
            <circle cx="320" cy="42" r="8" fill="#B8532A" />
            <circle cx="155" cy="202" r="8" fill="#1F5E4B" />
            <circle cx="485" cy="202" r="8" fill="#1F5E4B" />
            <text x="320" y="24" textAnchor="middle" className="svg-node-title">Society (Human Welfare)</text>
            <text x="155" y="226" textAnchor="middle" className="svg-node-title">Consumers (Satisfaction)</text>
            <text x="485" y="226" textAnchor="middle" className="svg-node-title">Company (Profits)</text>
            <text x="320" y="140" textAnchor="middle" className="svg-node-title" fill="#1F5E4B">Societal Marketing</text>
            <text x="320" y="160" textAnchor="middle" className="svg-caption">Balancing satisfaction, profit &amp; social impact</text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 1.3 — The Societal Marketing Triangle Balancing Three Stakeholders
          </figcaption>
        </figure>
      );

    case "consumer-decision":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 160" className="diagram-svg" role="img" aria-label="Five stages of Consumer Decision Making Process">
            {[
              { x: 14, label: "1. Need", sub: "Recognition" },
              { x: 138, label: "2. Info", sub: "Search" },
              { x: 262, label: "3. Evaluate", sub: "Alternatives" },
              { x: 386, label: "4. Purchase", sub: "Decision" },
              { x: 510, label: "5. Post-Buy", sub: "Evaluation" }
            ].map((step, i) => (
              <g key={step.label}>
                <rect
                  x={step.x}
                  y="36"
                  width="110"
                  height="76"
                  rx="12"
                  fill={i === 2 ? "#FDF4EF" : "#FFFFFF"}
                  stroke={i === 2 ? "#B8532A" : "#C8D6CE"}
                  strokeWidth="1.6"
                />
                <text x={step.x + 55} y="68" textAnchor="middle" className="svg-node-title">
                  {step.label}
                </text>
                <text x={step.x + 55} y="88" textAnchor="middle" className="svg-caption">
                  {step.sub}
                </text>
                {i < 4 && (
                  <path
                    d={`M ${step.x + 112} 74 L ${step.x + 123} 74`}
                    stroke="#1F5E4B"
                    strokeWidth="2"
                    markerEnd="url(#arrow)"
                  />
                )}
              </g>
            ))}
            <defs>
              <marker id="arrow" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#1F5E4B" />
              </marker>
            </defs>
            <text x="320" y="140" textAnchor="middle" className="svg-caption">
              High-involvement buys require deeper external search &amp; alternatives evaluation
            </text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 2.1 — Five-Stage Consumer Decision-Making Process
          </figcaption>
        </figure>
      );

    case "product-levels":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 240" className="diagram-svg" role="img" aria-label="Kotler's Five Levels of a Product">
            {[
              { r: 106, fill: "#F7F4ED", stroke: "#C9C0B1", label: "5. Potential Product (Future innovations)", y: 26 },
              { r: 85, fill: "#EBF2EE", stroke: "#9FC1B4", label: "4. Augmented (Brand, warranty, service)", y: 50 },
              { r: 64, fill: "#DCEAE3", stroke: "#6BA38F", label: "3. Expected (Warmth & comfort)", y: 74 },
              { r: 44, fill: "#B8D6C9", stroke: "#387C65", label: "2. Generic (Fit & fabric)", y: 98 },
              { r: 24, fill: "#1F5E4B", stroke: "#1F5E4B", label: "1. Core Benefit", y: 124 }
            ].map((ring, idx) => (
              <g key={ring.label}>
                <circle cx="170" cy="122" r={ring.r} fill={ring.fill} stroke={ring.stroke} strokeWidth="1.5" />
                <line x1={170 + ring.r - 4} y1={ring.y + 4} x2="310" y2={ring.y + 4} stroke="#8D9B95" strokeDasharray="3 3" />
                <rect x="314" y={ring.y - 12} width="308" height="28" rx="6" fill={idx === 4 ? "#1F5E4B" : "#FFFFFF"} stroke="#DCE2DE" />
                <text x="326" y={ring.y + 6} className={idx === 4 ? "svg-sub-light" : "svg-node-title-sm"}>
                  {ring.label}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="diagram-caption">
            Figure 3.1 — Five Concentric Levels of a Product (Core Benefit to Future Potential)
          </figcaption>
        </figure>
      );

    case "plc-curve":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 245" className="diagram-svg" role="img" aria-label="Product Life Cycle Sales and Profit Curves">
            <rect x="50" y="20" width="130" height="170" fill="#FDF4EF" opacity="0.6" />
            <rect x="180" y="20" width="140" height="170" fill="#EBF2EE" opacity="0.7" />
            <rect x="320" y="20" width="160" height="170" fill="#F4F0E8" opacity="0.7" />
            <rect x="480" y="20" width="130" height="170" fill="#F7ECEA" opacity="0.6" />

            <line x1="50" y1="190" x2="610" y2="190" stroke="#4B5B56" strokeWidth="1.5" />
            <line x1="50" y1="20" x2="50" y2="190" stroke="#4B5B56" strokeWidth="1.5" />

            <path d="M 55 186 C 140 180, 210 115, 290 70 C 370 35, 445 38, 600 120" fill="none" stroke="#1F5E4B" strokeWidth="3" />
            <path d="M 55 196 C 145 202, 220 145, 315 95 C 395 75, 465 110, 600 175" fill="none" stroke="#B8532A" strokeWidth="2.5" strokeDasharray="6 4" />

            <text x="115" y="38" textAnchor="middle" className="svg-kicker">INTRODUCTION</text>
            <text x="250" y="38" textAnchor="middle" className="svg-kicker">GROWTH</text>
            <text x="400" y="38" textAnchor="middle" className="svg-kicker">MATURITY</text>
            <text x="545" y="38" textAnchor="middle" className="svg-kicker">DECLINE</text>

            <text x="115" y="168" textAnchor="middle" className="svg-caption">Low profits</text>
            <text x="400" y="220" textAnchor="middle" className="svg-caption">
              Solid Green: Sales Volume · Dashed Terracotta: Profit Curve
            </text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 3.2 — Product Life Cycle (PLC): Sales &amp; Profit Trajectory Across Four Stages
          </figcaption>
        </figure>
      );

    case "channel-levels":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="Distribution Channel Levels Zero to Three">
            {[
              { y: 24, label: "0-Level (Direct)", nodes: ["Manufacturer", "Consumer"] },
              { y: 74, label: "1-Level", nodes: ["Manufacturer", "Retailer", "Consumer"] },
              { y: 124, label: "2-Level", nodes: ["Manufacturer", "Wholesaler", "Retailer", "Consumer"] },
              { y: 174, label: "3-Level", nodes: ["Manufacturer", "Agent/Jobber", "Wholesaler", "Retailer", "Consumer"] }
            ].map((row) => (
              <g key={row.label}>
                <text x="16" y={row.y + 20} className="svg-kicker">{row.label}</text>
                {row.nodes.map((node, idx) => {
                  const boxW = 92;
                  const gap = 14;
                  const x = 132 + idx * (boxW + gap);
                  return (
                    <g key={`${row.label}-${node}`}>
                      <rect
                        x={x}
                        y={row.y}
                        width={boxW}
                        height="30"
                        rx="6"
                        fill={idx === 0 || idx === row.nodes.length - 1 ? "#1F5E4B" : "#FFFFFF"}
                        stroke="#B8C7BF"
                      />
                      <text
                        x={x + boxW / 2}
                        y={row.y + 19}
                        textAnchor="middle"
                        className={idx === 0 || idx === row.nodes.length - 1 ? "svg-sub-light" : "svg-node-title-sm"}
                      >
                        {node}
                      </text>
                      {idx < row.nodes.length - 1 && (
                        <line x1={x + boxW} y1={row.y + 15} x2={x + boxW + gap} y2={row.y + 15} stroke="#B8532A" strokeWidth="1.6" />
                      )}
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
          <figcaption className="diagram-caption">
            Figure 4.1 — Consumer Marketing Channel Levels (Zero-Level Direct to Three-Level Indirect)
          </figcaption>
        </figure>
      );

    case "promotion-mix":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 190" className="diagram-svg" role="img" aria-label="Five tools of Marketing Communication Mix">
            <rect x="210" y="14" width="220" height="44" rx="10" fill="#1F5E4B" />
            <text x="320" y="41" textAnchor="middle" className="svg-title-light">PROMOTION / COMMUNICATION MIX</text>
            {[
              { x: 18, name: "Advertising", sub: "Paid non-personal" },
              { x: 140, name: "Personal Selling", sub: "Oral 2-way pitch" },
              { x: 262, name: "Sales Promotion", sub: "Short-term incentive" },
              { x: 384, name: "Public Relations", sub: "Goodwill & image" },
              { x: 506, name: "Direct Marketing", sub: "Email, SMS, DRTV" }
            ].map((tool) => (
              <g key={tool.name}>
                <line x1="320" y1="58" x2={tool.x + 56} y2="96" stroke="#B8532A" strokeWidth="1.5" />
                <rect x={tool.x} y="96" width="114" height="72" rx="10" fill="#FFFFFF" stroke="#C8D6CE" />
                <text x={tool.x + 57} y="127" textAnchor="middle" className="svg-node-title-sm">{tool.name}</text>
                <text x={tool.x + 57} y="148" textAnchor="middle" className="svg-caption">{tool.sub}</text>
              </g>
            ))}
          </svg>
          <figcaption className="diagram-caption">
            Figure 4.2 — The Five Core Tools of the Marketing Communication Mix
          </figcaption>
        </figure>
      );

    case "control-loop":
      return (
        <figure className="diagram-card">
          <svg viewBox="0 0 640 165" className="diagram-svg" role="img" aria-label="Four Steps of Marketing Control Process">
            {[
              { x: 18, t: "1. Set Standards", s: "Quantitative & qualitative" },
              { x: 174, t: "2. Appraise", s: "Compare via MIS" },
              { x: 330, t: "3. Correct", s: "Trace deviations" },
              { x: 486, t: "4. Reformulate", s: "Adjust plan & targets" }
            ].map((step, i) => (
              <g key={step.t}>
                <rect x={step.x} y="28" width="136" height="74" rx="10" fill="#FFFFFF" stroke="#1F5E4B" strokeWidth="1.5" />
                <text x={step.x + 68} y="60" textAnchor="middle" className="svg-node-title-sm">{step.t}</text>
                <text x={step.x + 68} y="80" textAnchor="middle" className="svg-caption">{step.s}</text>
                {i < 3 && (
                  <line x1={step.x + 136} y1="65" x2={step.x + 156} y2="65" stroke="#B8532A" strokeWidth="2" />
                )}
              </g>
            ))}
            <path d="M 554 102 L 554 134 L 86 134 L 86 105" fill="none" stroke="#B8532A" strokeWidth="1.8" strokeDasharray="5 3" />
            <text x="320" y="152" textAnchor="middle" className="svg-caption">Continuous feedback loop driven by Marketing Information System (MIS)</text>
          </svg>
          <figcaption className="diagram-caption">
            Figure 5.1 — Closed-Loop Marketing Control Process
          </figcaption>
        </figure>
      );

    default:
      return null;
  }
};
