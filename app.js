(() => {
  const EMAIL = "erikasoyaj@gmail.com";
  const PORTAL_URL = "https://6a33d3c41ded043c786bf74d--peerassesmentergonomi.netlify.app/";

  // Mobile nav toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  // Copy email buttons
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast("Email disalin: " + EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Email disalin: " + EMAIL);
    }
  }
  ["copyEmailHero", "copyEmailFooter"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", copyEmail);
  });

  // Generic tab switcher helper
  function bindTabs(btnSelector, panelSelector, btnAttr, panelAttr) {
    const btns = document.querySelectorAll(btnSelector);
    const panels = document.querySelectorAll(panelSelector);
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute(btnAttr);
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          const show = p.getAttribute(panelAttr) === key;
          p.hidden = !show;
          p.classList.toggle("is-active", show);
        });
      });
    });
  }

  bindTabs("[data-comp]", "[data-comp-panel]", "data-comp", "data-comp-panel");
  bindTabs("[data-rtab]", "[data-rpanel]", "data-rtab", "data-rpanel");
  bindTabs("[data-ptab]", "[data-ppanel]", "data-ptab", "data-ppanel");
  bindTabs("[data-case]", "[data-cpanel]", "data-case", "data-cpanel");

  // Interactive Role Lens Switcher
  const lensBtns = document.querySelectorAll("[data-lens]");
  const lensItems = document.querySelectorAll(".lens-item, .focus-tags .tag, #skillCloud .sk");
  const lensCount = document.getElementById("lensCount");

  function applyLens(lens) {
    let matched = 0;
    let total = 0;
    lensItems.forEach((el) => {
      const tags = (el.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
      if (!tags.length) return;
      total += 1;
      if (lens === "all") {
        el.classList.remove("is-dimmed", "is-highlighted");
        matched += 1;
      } else if (tags.includes(lens)) {
        el.classList.remove("is-dimmed");
        el.classList.add("is-highlighted");
        matched += 1;
      } else {
        el.classList.add("is-dimmed");
        el.classList.remove("is-highlighted");
      }
    });
    if (lensCount) {
      lensCount.textContent = lens === "all"
        ? "Menampilkan semua item"
        : `${matched} dari ${total} item relevan`;
    }
  }
  lensBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lens = btn.getAttribute("data-lens");
      lensBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      applyLens(lens);
    });
  });

  // On-demand Netlify Live Preview iframe
  const loadIframeBtn = document.getElementById("loadIframeBtn");
  const iframeSlot = document.getElementById("iframeSlot");
  if (loadIframeBtn && iframeSlot) {
    loadIframeBtn.addEventListener("click", () => {
      if (iframeSlot.querySelector("iframe")) return;
      const frame = document.createElement("iframe");
      frame.src = PORTAL_URL;
      frame.title = "Pratinjau Live Portal Penilaian Laboratorium Ergonomi 2026";
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      iframeSlot.innerHTML = "";
      iframeSlot.appendChild(frame);
      loadIframeBtn.textContent = "Pratinjau aktif";
      loadIframeBtn.disabled = true;
    });
  }

  // Interactive BPMN Pipeline Stepper
  const bpmnSteps = [
    {
      title: "1. Requirement & Multi-Currency Spec",
      desc: "Mengadakan diskusi bersama user bisnis dan tim teknis untuk mendokumentasikan kebutuhan fungsional, aturan mata uang ganda, serta asesmen usulan penyesuaian antarmuka (UI/UX)."
    },
    {
      title: "2. Visio BPMN To-Be Flow",
      desc: "Memetakan alur proses bisnis target menggunakan notasi BPMN di Microsoft Visio lengkap dengan swimlane peran, titik persetujuan, dan penanganan pengecualian."
    },
    {
      title: "3. Test Cases & UAT Execution",
      desc: "Menyusun skenario uji (test cases) berdasarkan spesifikasi, mendampingi User Acceptance Testing (UAT) bersama perwakilan divisi, serta memverifikasi perbaikan pasca-testing."
    },
    {
      title: "4. Issue Ticketing & MoM Documentation",
      desc: "Mencatat bug/isu secara terstruktur dalam sistem ticketing, memantau progres resolusi bersama tim engineer, dan menerbitkan Minutes of Meeting (MoM) tiap sesi koordinasi."
    }
  ];
  const stepBtns = document.querySelectorAll("[data-step]");
  const stepOutput = document.getElementById("stepOutput");
  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-step"));
      stepBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      const item = bpmnSteps[idx];
      if (stepOutput && item) {
        stepOutput.innerHTML = `<strong>${item.title}</strong><p>${item.desc}</p>`;
      }
    });
  });

  // Illustrative Python Fuzzy Matching Simulator (synthetic sample data only)
  const MASTER_CATALOG = [
    { code: "PKG-00412", name: "Karton Box Corrugated 40x30x25 cm" },
    { code: "OFF-01108", name: "Tinta Printer Hitam Botol 100 ml" },
    { code: "PKG-00891", name: "Plastik Wrap Stretch Film Roll 50 cm" },
    { code: "PPE-00234", name: "Sarung Tangan Nitril Size M (Box/100)" },
    { code: "LBL-00517", name: "Label Thermal Barcode 100x50 mm" },
    { code: "PKG-00205", name: "Lakban Bening Opp Tape 48 mm x 90 yd" }
  ];

  function bigramSimilarity(a, b) {
    const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const sa = clean(a);
    const sb = clean(b);
    if (!sa || !sb) return 0;
    if (sa === sb) return 1;
    const bigrams = (s) => {
      const m = new Map();
      for (let i = 0; i < s.length - 1; i++) {
        const g = s.slice(i, i + 2);
        m.set(g, (m.get(g) || 0) + 1);
      }
      return m;
    };
    const ba = bigrams(sa);
    const bb = bigrams(sb);
    let overlap = 0;
    ba.forEach((count, g) => {
      if (bb.has(g)) overlap += Math.min(count, bb.get(g));
    });
    const base = (2 * overlap) / (Math.max(1, sa.length - 1) + Math.max(1, sb.length - 1));
    // Boost shared numeric tokens (sizes/volumes)
    const numsA = sa.match(/\d+/g) || [];
    const numsB = sb.match(/\d+/g) || [];
    const numBonus = numsA.some((n) => numsB.includes(n)) ? 0.14 : 0;
    return Math.min(0.99, base + numBonus);
  }

  const fuzzyInput = document.getElementById("fuzzyInput");
  const fuzzyResults = document.getElementById("fuzzyResults");
  function renderFuzzy(query) {
    if (!fuzzyResults) return;
    const q = (query || "").trim();
    if (!q) {
      fuzzyResults.innerHTML = `<div class="fz-empty">Pilih contoh di atas atau ketik singkatan nama produk gudang untuk menguji pencocokan.</div>`;
      return;
    }
    const ranked = MASTER_CATALOG
      .map((item) => ({ ...item, score: Math.round(bigramSimilarity(q, item.name) * 100) }))
      .sort((x, y) => y.score - x.score)
      .slice(0, 3);
    fuzzyResults.innerHTML = ranked.map((r) => `
      <div class="fz-row">
        <span class="fz-legacy">${q.replace(/</g, "&lt;")}</span>
        <span class="fz-arrow" aria-hidden="true">&rarr;</span>
        <span><strong class="mono">${r.code}</strong> &bull; ${r.name}</span>
        <span class="fz-score">${r.score}% cocok</span>
      </div>
    `).join("");
  }
  if (fuzzyInput) {
    fuzzyInput.addEventListener("input", () => renderFuzzy(fuzzyInput.value));
    renderFuzzy("KRTN BOX UK 40X30 CM");
    fuzzyInput.value = "KRTN BOX UK 40X30 CM";
  }
  document.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-sample");
      if (fuzzyInput) fuzzyInput.value = val;
      renderFuzzy(val);
    });
  });

  // Skill category filter
  const sfBtns = document.querySelectorAll("[data-sfilter]");
  const skillPills = document.querySelectorAll("#skillCloud .sk");
  sfBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-sfilter");
      sfBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      skillPills.forEach((sk) => {
        sk.hidden = !(cat === "all" || sk.getAttribute("data-scat") === cat);
      });
    });
  });

  // Project Lightbox Modal
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  let lastFocused = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll(".photo-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!modal) return;
      lastFocused = card;
      modalImg.src = card.getAttribute("data-modal-img") || "";
      modalImg.alt = card.getAttribute("data-modal-title") || "";
      modalTitle.textContent = card.getAttribute("data-modal-title") || "";
      modalDesc.textContent = card.getAttribute("data-modal-desc") || "";
      modal.hidden = false;
      modalClose.focus();
    });
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
})();
