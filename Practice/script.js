const agents = [
    { name: "Billy", faction: "Cunning Hares", element: "Physical", role: "Attack", Image: "./images/billy.jpg" },
    { name: "Anby", faction: "Cunning Hares", element: "Electric", role: "Stun", Image: "./images/anby.jpg" },
    { name: "Nicole", faction: "Cunning Hares", element: "Ether", role: "Support", Image: "./images/nicole.jpg" },
    { name: "Nekomata", faction: "Cunning Hares", element: "Physical", role: "Attack", Image: "./images/nekomata.jpg" },

    // --- Belobog Heavy Industries ---
    { name: "Koleda", faction: "Belobog Heavy Industries", element: "Fire", role: "Stun", Image: "./images/koleda.jpg" },
    { name: "Grace", faction: "Belobog Heavy Industries", element: "Electric", role: "Anomaly", Image: "./images/grace.jpg" },
    { name: "Ben", faction: "Belobog Heavy Industries", element: "Fire", role: "Defense", Image: "./images/ben.jpg" },
    { name: "Anton", faction: "Belobog Heavy Industries", element: "Electric", role: "Attack", Image: "./images/anton.jpg" },

    // --- Victoria Housekeeping Co. ---
    { name: "Ellen", faction: "Victoria Housekeeping Co.", element: "Ice", role: "Attack", Image: "./images/ellen.jpg" },
    { name: "Lycaon", faction: "Victoria Housekeeping Co.", element: "Ice", role: "Stun", Image: "./images/lycaon.jpg" },
    { name: "Rina", faction: "Victoria Housekeeping Co.", element: "Electric", role: "Support", Image: "./images/rina.jpg" },
    { name: "Corin", faction: "Victoria Housekeeping Co.", element: "Physical", role: "Attack", Image: "./images/corin.jpg" },

    // --- Sons of Calydon ---
    { name: "Piper", faction: "Sons of Calydon", element: "Physical", role: "Anomaly", Image: "./images/piper.jpg" },
    { name: "Lucy", faction: "Sons of Calydon", element: "Fire", role: "Support", Image: "./images/lucy.jpg" },
    { name: "Caesar", faction: "Sons of Calydon", element: "Physical", role: "Defense", Image: "./images/caesar.jpg" },
    { name: "Burnice", faction: "Sons of Calydon", element: "Fire", role: "Anomaly", Image: "./images/burnice.jpg" },

    // --- Section 6 ---
    { name: "Soukaku", faction: "Section 6", element: "Ice", role: "Support", Image: "./images/soukaku.jpg" },
    { name: "Miyabi", faction: "Section 6", element: "Ice", role: "Anomaly", Image: "./images/miyabi.jpg" },
    { name: "Yanagi", faction: "Section 6", element: "Electric", role: "Anomaly", Image: "./images/yanagi.jpg" },

    // --- New Eridu Public Security (PubSec) ---
    { name: "Zhu Yuan", faction: "New Eridu Public Security", element: "Ether", role: "Attack", Image: "./images/zhuyuan.jpg" },
    { name: "Qingyi", faction: "New Eridu Public Security", element: "Electric", role: "Stun", Image: "./images/qingyi.jpg" },
    { name: "Jane", faction: "New Eridu Public Security", element: "Physical", role: "Anomaly", Image: "./images/jane.jpg" },
    { name: "Seth", faction: "New Eridu Public Security", element: "Electric", role: "Defense", Image: "./images/seth.jpg" },

    // --- Obol Squad ---
    { name: "Soldier 11", faction: "Obol Squad", element: "Fire", role: "Attack", Image: "./images/soldier11.jpg" }
];
// 1. Find the container in the HTML
const container = document.getElementById('agent-cards');

// group agents by faction
const columnsPerFaction = {
  "Cunning Hares": 4,
  "Section 6": 3,
  // add other specific counts as needed
};
const grouped = agents.reduce((acc, a, idx) => {
  acc[a.faction] = acc[a.faction] || [];
  acc[a.faction].push({ ...a, _idx: idx });
  return acc;
}, {});

// render each faction as its own row (grid)
const html = Object.keys(grouped).map(faction => {
  const cols = columnsPerFaction[faction] || 4;
  const cards = grouped[faction].map(agent => `
    <div class="agent-info" data-index="${agent._idx}">
      <h3 class="agent-faction">${agent.faction}</h3>
      <div class="image-box">
        <img class="agent-image" src="${agent.Image}" alt="${agent.name}"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-image')" />
        <div class="agent-name"><h2>${agent.name}</h2></div>
      </div>
      <div class="role-tag">${agent.role}</div>
      <div class="element-badge">${agent.element}</div>
    </div>
  `).join('');
  return `
    <section class="faction-section">
      <h2 class="faction-title">${faction}</h2>
      <div class="faction-row" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
        ${cards}
      </div>
    </section>
  `;
}).join('');
container.innerHTML = html;

// create modal HTML and append to body
const modalHTML = `
<div id="agent-modal" class="hidden" aria-hidden="true">
  <div class="modal-overlay" data-close></div>
  <div class="modal-window" role="dialog" aria-modal="true">
    <button class="modal-close" aria-label="Close">&times;</button>
    <div class="modal-content">
      <!-- populated dynamically -->
    </div>
  </div>
</div>
`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

const modal = document.getElementById('agent-modal');
const modalContent = modal.querySelector('.modal-content');
const closeBtn = modal.querySelector('.modal-close');

// show modal helper
function showAgentModal(agent) {
    modalContent.innerHTML = `
        <img class="modal-image" src="${agent.Image}" alt="${agent.name}" />
        <h2 style="margin:8px 0 4px;">${agent.name}</h2>
        <p style="margin:0 0 10px;color:#ffd">${agent.faction}</p>
        <div class="modal-row">
          <div class="modal-badge">Role: ${agent.role}</div>
          <div class="modal-badge">Element: ${agent.element}</div>
        </div>
        <p style="margin-top:12px;color:#ccc;">Add more details or description here.</p>
    `;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

// hide modal helper
function hideModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// event delegation: open modal when clicking a card
container.addEventListener('click', (e) => {
    const card = e.target.closest('.agent-info');
    if (!card) return;
    const idx = card.dataset.index;
    const agent = agents[idx];
    if (agent) showAgentModal(agent);
});

// close handlers
closeBtn.addEventListener('click', hideModal);
modal.querySelector('.modal-overlay').addEventListener('click', hideModal);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) hideModal();
});