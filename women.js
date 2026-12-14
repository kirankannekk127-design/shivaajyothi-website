// ============================================================
//  Animated Small Business Women illustrations (pure SVG + CSS)
// ============================================================
(function () {
  const LOOKS = [
    { saree: "#D81B60", border: "#F2B544", skin: "#A86B3C", hair: "#2B1A14" },
    { saree: "#AD1457", border: "#FFD36B", skin: "#C68642", hair: "#3A2218" },
    { saree: "#3FA796", border: "#F2B544", skin: "#8D5524", hair: "#1E120D" },
    { saree: "#9E1250", border: "#FFD36B", skin: "#E0AC69", hair: "#2B1A14" }
  ];

  // arm: "wave" (hand up) | "work" (hand forward)
  function woman(look, arm, x) {
    const L = look;
    const namaste = arm === "namaste";
    const leftArm = namaste
      ? `<path d="M40 101 Q34 118 56 116" stroke="${L.skin}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      : `<path d="M40 101 Q29 128 37 152" stroke="${L.skin}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    const armPath = namaste
      ? `<path d="M80 100 Q86 118 64 116" stroke="${L.skin}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M60 98 Q55 108 56 118 L64 118 Q65 108 60 98Z" fill="${L.skin}" stroke="#8a5a3c" stroke-width=".6"/>`
      : arm === "wave"
      ? `<path d="M80 100 Q98 88 97 66" stroke="${L.skin}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="97" cy="62" r="6" fill="${L.skin}"/>`
      : `<path d="M80 100 Q96 118 108 128" stroke="${L.skin}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="110" cy="130" r="5.5" fill="${L.skin}"/>`;
    return `
    <g transform="translate(${x},0)">
      <ellipse cx="60" cy="194" rx="40" ry="5" fill="#000" opacity=".08"/>
      <g class="${namaste ? "w-bow" : "w-bob"}">
        <path d="M45 62 Q38 100 48 124 L55 122 Q48 96 52 64Z" fill="${L.hair}"/>
        <path d="M38 98 Q60 86 82 98 L96 188 Q60 198 24 188Z" fill="${L.saree}"/>
        <path d="M24 183 Q60 193 96 183 L96 188 Q60 198 24 188Z" fill="${L.border}"/>
        <path d="M52 140 L48 184 M60 140 L60 188 M68 140 L72 184" stroke="${L.border}" stroke-width="1.5" opacity=".55"/>
        <path d="M78 96 L44 148 L53 154 L87 103Z" fill="${L.border}" opacity=".9"/>
        <rect x="54" y="77" width="12" height="15" rx="4" fill="${L.skin}"/>
        ${leftArm}
        <circle cx="60" cy="62" r="20" fill="${L.skin}"/>
        <path d="M40 63 Q39 38 60 38 Q81 38 80 63 Q77 48 60 48 Q45 48 40 63Z" fill="${L.hair}"/>
        <circle cx="60" cy="35" r="8" fill="${L.hair}"/>
        <circle cx="67" cy="31" r="3" fill="#fff"/><circle cx="71" cy="35" r="2.4" fill="#fff"/>
        <g class="w-blink"><circle cx="53" cy="63" r="2" fill="#2B1A14"/><circle cx="67" cy="63" r="2" fill="#2B1A14"/></g>
        <path d="M54 71 Q60 76 66 71" stroke="#7A2E2E" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="60" cy="54.5" r="1.8" fill="#D81B60"/>
        <circle cx="40.5" cy="68" r="2.2" fill="#F2B544"/><circle cx="79.5" cy="68" r="2.2" fill="#F2B544"/>
        <g class="${namaste ? "" : arm === "wave" ? "w-wave" : "w-work"}">${armPath}</g>
      </g>
    </g>`;
  }

  const PROPS = [
    // 0: Saree / boutique — saree stack + hanging saree
    () => `
      <rect x="138" y="182" width="90" height="8" rx="3" fill="#D9A58C"/>
      <rect x="146" y="166" width="70" height="16" rx="4" fill="#E85A8C"/><rect x="146" y="176" width="70" height="3" fill="#F2B544"/>
      <rect x="150" y="150" width="62" height="16" rx="4" fill="#3FA796"/><rect x="150" y="160" width="62" height="3" fill="#FFD36B"/>
      <rect x="154" y="134" width="54" height="16" rx="4" fill="#FFB38A"/><rect x="154" y="144" width="54" height="3" fill="#C2185B"/>
      <g class="p-swing"><path d="M182 40 L182 52 M166 62 L182 52 L198 62Z" stroke="#7A5A6E" stroke-width="2" fill="none"/>
      <path d="M166 62 L198 62 L204 118 L160 118Z" fill="#9E1250"/><rect x="160" y="110" width="44" height="6" fill="#F2B544"/></g>`,
    // 1: Tailoring — sewing machine
    () => `
      <rect x="132" y="168" width="100" height="10" rx="3" fill="#D9A58C"/>
      <path d="M146 168 L146 128 Q146 116 158 116 L214 116 Q222 116 222 124 L222 136 L178 136 L178 168Z" fill="#C2185B"/>
      <rect x="150" y="122" width="34" height="5" rx="2" fill="#FFD36B"/>
      <circle cx="214" cy="126" r="7" fill="#FFE3D3" class="p-spin"/>
      <g class="p-needle"><rect x="198" y="136" width="3" height="20" fill="#7A5A6E"/></g>
      <rect x="176" y="158" width="60" height="10" fill="#FFB38A" class="p-cloth"/>
      <circle cx="160" cy="112" r="5" fill="#3FA796"/><path d="M160 107 L160 100" stroke="#3FA796" stroke-width="2"/>`,
    // 2: Home foods — pot with steam + pickle jar
    () => `
      <rect x="132" y="170" width="100" height="10" rx="3" fill="#D9A58C"/>
      <path d="M140 132 L192 132 L188 170 L144 170Z" fill="#9E1250"/>
      <rect x="136" y="126" width="60" height="8" rx="4" fill="#C2185B"/>
      <g class="p-steam"><path d="M152 120 Q146 110 152 100 Q158 90 152 80" stroke="#E0C8C0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M166 120 Q160 108 166 96 Q172 86 166 74" stroke="#E0C8C0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M180 120 Q174 110 180 100 Q186 90 180 80" stroke="#E0C8C0" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <rect x="204" y="138" width="22" height="32" rx="5" fill="#F2B544" opacity=".9"/><rect x="202" y="132" width="26" height="8" rx="3" fill="#E85A8C"/>
      <rect x="208" y="150" width="14" height="10" rx="2" fill="#fff" opacity=".8"/>`,
    // 3: Beauty / mehendi — mirror with sparkles
    () => `
      <rect x="132" y="176" width="100" height="10" rx="3" fill="#D9A58C"/>
      <rect x="178" y="128" width="8" height="48" fill="#C2185B"/>
      <ellipse cx="182" cy="96" rx="34" ry="42" fill="#C2185B"/>
      <ellipse cx="182" cy="96" rx="27" ry="35" fill="#FFF4EC"/>
      <path d="M168 80 L176 72 M168 94 L186 76" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <g class="p-twinkle"><path d="M214 56 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#F2B544"/></g>
      <g class="p-twinkle d2"><path d="M144 66 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#E85A8C"/></g>
      <rect x="140" y="160" width="14" height="16" rx="3" fill="#E85A8C"/><rect x="143" y="154" width="8" height="7" rx="2" fill="#F2B544"/>`
  ];

  window.womenScene = function (i) {
    const k = i % 4, look = LOOKS[k];
    const arm = k === 0 || k === 3 ? "wave" : "work";
    return `<svg viewBox="0 0 240 200" role="img" aria-label="Small business woman">${PROPS[k]()}${woman(look, arm, 4)}</svg>`;
  };

  // Single waving woman for the entry house scene
  window.womanFigure = function (i) {
    return `<svg viewBox="0 0 120 200" aria-hidden="true">${woman(LOOKS[i % 4], "namaste", 0)}</svg>`;
  };
})();
