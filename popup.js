const api = globalThis.browser ?? globalThis.chrome;

const titre = document.getElementById("titre");
const domaine = document.getElementById("domaine");
const message = document.getElementById("message");

api.tabs.query({ active: true, currentWindow: true })
  .then(([onglet]) => {
    const url = onglet?.url;

    if (!url || !/^https?:\/\//i.test(url)) {
      titre.textContent = "Titre indisponible";
      domaine.textContent = "—";
      message.textContent =
        "Ouvrez une page HTTP ou HTTPS : les pages internes du navigateur ne sont pas prises en charge.";
      return;
    }

    try {
      const adresse = new URL(url);

      titre.textContent = onglet.title?.trim() || "Titre indisponible";
      domaine.textContent = adresse.hostname;
      message.textContent = "";
    } catch {
      titre.textContent = "Titre indisponible";
      domaine.textContent = "—";
      message.textContent = "Impossible de lire l’adresse de cet onglet.";
    }
  })
  .catch(() => {
    titre.textContent = "Titre indisponible";
    domaine.textContent = "—";
    message.textContent = "Impossible de lire l’onglet actif.";
  });
