document.addEventListener("DOMContentLoaded", () => {
  const starsContainer = document.getElementById("stars");
  const flowersContainer = document.getElementById("flowersContainer");
  const headerContent = document.getElementById("headerContent");
  const reloadBtn = document.getElementById("reloadBtn");

  const originalFlowersHTML = flowersContainer.innerHTML;
  let headerTimer;

  // Cria estrelas pulsantes no céu noturno
  function createStars() {
    const starCount = 140;
    starsContainer.innerHTML = "";

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      star.classList.add("star");

      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const size = Math.random() * 2.5 + 1;
      const duration = Math.random() * 3 + 2;
      const delay = Math.random() * 4;

      star.style.left = `${x}%`;
      star.style.top = `${y}%`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.setProperty("--duration", `${duration}s`);
      star.style.setProperty("--delay", `${delay}s`);

      starsContainer.appendChild(star);
    }
  }

  // Inicia ou reinicia as flores e revela o texto somente após nascerem
  function startBlooming() {
    clearTimeout(headerTimer);
    headerContent.classList.remove("visible");

    document.body.classList.add("not-loaded");
    flowersContainer.innerHTML = originalFlowersHTML;
    void flowersContainer.offsetWidth;

    setTimeout(() => {
      document.body.classList.remove("not-loaded");

      // Revela o "Feliz 19 Anos, Rayana!" logo após os lírios desabrocharem (~3.7s)
      headerTimer = setTimeout(() => {
        headerContent.classList.add("visible");
      }, 3700);
    }, 300);
  }

  reloadBtn.addEventListener("click", startBlooming);

  createStars();
  startBlooming();
});