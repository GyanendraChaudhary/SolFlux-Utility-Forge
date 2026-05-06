const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

const holdingInput = document.getElementById("holdingInput");
const stakingInput = document.getElementById("stakingInput");
const defiInput = document.getElementById("defiInput");
const communityInput = document.getElementById("communityInput");

const holdingValue = document.getElementById("holdingValue");
const stakingValue = document.getElementById("stakingValue");
const defiValue = document.getElementById("defiValue");
const communityValue = document.getElementById("communityValue");

const stagePill = document.getElementById("stagePill");
const scoreTitle = document.getElementById("scoreTitle");
const scoreMeter = document.getElementById("scoreMeter");
const boostResult = document.getElementById("boostResult");
const daoResult = document.getElementById("daoResult");
const tierResult = document.getElementById("tierResult");
const statusResult = document.getElementById("statusResult");
const hintText = document.getElementById("hintText");
const heroPower = document.getElementById("heroPower");

function updateSimulator() {
  const holdScore = Math.min(Number(holdingInput.value) / 365 * 100, 100);
  const stakeScore = Number(stakingInput.value);
  const defiScore = Number(defiInput.value);
  const communityScore = Number(communityInput.value);

  const finalScore = Math.round(
    holdScore * 0.25 +
    stakeScore * 0.28 +
    defiScore * 0.22 +
    communityScore * 0.25
  );

  let stage = "Dormant";
  let boost = "1.1x";
  let dao = "Low";
  let tier = "Starter";
  let status = "Growing";
  let hint = "Increase staking and community activity to unlock Awakened status.";

  if (finalScore >= 40) {
    stage = "Awakened";
    boost = "1.6x";
    dao = "Medium";
    tier = "Builder";
    status = "Eligible";
    hint = "Increase holding time and DeFi participation to move closer to Ascended status.";
  }

  if (finalScore >= 78) {
    stage = "Ascended";
    boost = "2.4x";
    dao = "High";
    tier = "Guardian";
    status = "Prime";
    hint = "Ascended profile reached. This profile can qualify for premium access and stronger recognition.";
  }

  holdingValue.textContent = holdingInput.value;
  stakingValue.textContent = stakingInput.value;
  defiValue.textContent = defiInput.value;
  communityValue.textContent = communityInput.value;

  stagePill.textContent = stage;
  scoreTitle.textContent = `Flux Score: ${finalScore}/100`;
  scoreMeter.style.width = `${finalScore}%`;
  boostResult.textContent = boost;
  daoResult.textContent = dao;
  tierResult.textContent = tier;
  statusResult.textContent = status;
  hintText.textContent = hint;
  heroPower.textContent = `${Math.max(50, finalScore)}%`;

  document.querySelectorAll(".stage-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.stage === stage);
  });
}

[holdingInput, stakingInput, defiInput, communityInput].forEach((input) => {
  input.addEventListener("input", updateSimulator);
});

updateSimulator();

const identityForm = document.getElementById("identityForm");
const usernameInput = document.getElementById("usernameInput");
const stageInput = document.getElementById("stageInput");
const roleInput = document.getElementById("roleInput");
const walletInput = document.getElementById("walletInput");

const nameOutput = document.getElementById("nameOutput");
const stageOutput = document.getElementById("stageOutput");
const roleOutput = document.getElementById("roleOutput");
const walletOutput = document.getElementById("walletOutput");
const passScoreOutput = document.getElementById("passScoreOutput");
const identityPass = document.getElementById("identityPass");

const stageScores = {
  Dormant: 44,
  Awakened: 87,
  Ascended: 96
};

identityForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim() || "SolFluxUser";
  const stage = stageInput.value;
  const role = roleInput.value;
  const wallet = walletInput.value;

  nameOutput.textContent = username;
  stageOutput.textContent = `${stage} Stage`;
  roleOutput.textContent = role;
  walletOutput.textContent = wallet;
  passScoreOutput.textContent = `${stageScores[stage]}/100`;

  identityPass.animate(
    [
      { transform: "scale(0.98)", filter: "brightness(1)" },
      { transform: "scale(1.025)", filter: "brightness(1.25)" },
      { transform: "scale(1)", filter: "brightness(1)" }
    ],
    {
      duration: 650,
      easing: "ease-out"
    }
  );
});

const animatedCards = document.querySelectorAll(
  ".stage-card, .utility-grid article, .role-grid article, .roadmap-grid article"
);

const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          {
            duration: 520,
            easing: "ease-out",
            fill: "both"
          }
        );

        cardObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

animatedCards.forEach((card) => cardObserver.observe(card));