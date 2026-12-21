const API_URL = "http://127.0.0.1:8000/api/livres";

const form = document.querySelector("#livreForm");
const tbody = document.querySelector("#livresTableBody");
const messageBox = document.querySelector("#message");
const submitButton = document.querySelector("#submitButton");
const cancelEditButton = document.querySelector("#cancelEdit");
const formTitle = document.querySelector("#formTitle");

let livres = [];
let livreEnCoursEdition = null;

function afficherMessage(texte, type = "success") {
  messageBox.textContent = texte;
  messageBox.className = `alert alert-${type}`;
}

function cacherMessage() {
  messageBox.textContent = "";
  messageBox.className = "alert d-none";
}

function echapperHTML(valeur) {
  return String(valeur).replace(
    /[&<>"']/g,
    (caractere) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[caractere],
  );
}

async function lireReponse(response) {
  const contenu =
    response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    const erreurs = contenu?.errors
      ? Object.values(contenu.errors).flat().join(" ")
      : contenu?.message;

    throw new Error(erreurs || `Erreur HTTP ${response.status}`);
  }

  return contenu;
}

async function chargerLivres() {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/json" },
    });

    const resultat = await lireReponse(response);
    livres = resultat.data;
    afficherLivres();
  } catch (erreur) {
    afficherMessage(
      `Impossible de charger le catalogue : ${erreur.message}`,
      "danger",
    );
  }
}

function afficherLivres() {
  if (livres.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">Aucun livre enregistré.</td></tr>';
    return;
  }

  tbody.innerHTML = livres
    .map(
      (livre) => `
    <tr>
      <td>${echapperHTML(livre.id)}</td>
      <td>${echapperHTML(livre.titre)}</td>
      <td>${echapperHTML(livre.auteur)}</td>
      <td>${echapperHTML(livre.prix)} DH</td>
      <td>${echapperHTML(livre.quantite)}</td>
      <td class="text-nowrap">
        <button class="btn btn-sm btn-outline-primary me-1"
          data-action="modifier" data-id="${echapperHTML(livre.id)}">
          Modifier
        </button>
        <button class="btn btn-sm btn-outline-danger"
          data-action="supprimer" data-id="${echapperHTML(livre.id)}">
          Supprimer
        </button>
      </td>
    </tr>
  `,
    )
    .join("");
}

function terminerEdition() {
  livreEnCoursEdition = null;
  form.reset();
  formTitle.textContent = "Ajouter un livre";
  submitButton.textContent = "Ajouter";
  cancelEditButton.classList.add("d-none");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  cacherMessage();

  const donnees = {
    titre: document.querySelector("#titre").value.trim(),
    auteur: document.querySelector("#auteur").value.trim(),
    prix: Number(document.querySelector("#prix").value),
    quantite: Number(document.querySelector("#quantite").value),
  };

  const edition = livreEnCoursEdition !== null;
  const url = edition ? `${API_URL}/${livreEnCoursEdition}` : API_URL;

  try {
    const response = await fetch(url, {
      method: edition ? "PUT" : "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(donnees),
    });

    await lireReponse(response);
    afficherMessage(edition ? "Livre modifié." : "Livre ajouté.");
    terminerEdition();
    await chargerLivres();
  } catch (erreur) {
    afficherMessage(`La demande n’a pas abouti : ${erreur.message}`, "danger");
  }
});

tbody.addEventListener("click", async (event) => {
  const bouton = event.target.closest("button[data-action]");
  if (!bouton) return;

  const id = Number(bouton.dataset.id);
  const livre = livres.find((element) => Number(element.id) === id);
  if (!livre) return;

  if (bouton.dataset.action === "modifier") {
    livreEnCoursEdition = id;
    document.querySelector("#titre").value = livre.titre;
    document.querySelector("#auteur").value = livre.auteur;
    document.querySelector("#prix").value = livre.prix;
    document.querySelector("#quantite").value = livre.quantite;
    formTitle.textContent = `Modifier le livre ${id}`;
    submitButton.textContent = "Enregistrer";
    cancelEditButton.classList.remove("d-none");
    document.querySelector("#titre").focus();
  }

  if (bouton.dataset.action === "supprimer") {
    if (!confirm(`Supprimer « ${livre.titre} » ?`)) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      await lireReponse(response);
      if (livreEnCoursEdition === id) terminerEdition();
      afficherMessage("Livre supprimé.");
      await chargerLivres();
    } catch (erreur) {
      afficherMessage(`Suppression impossible : ${erreur.message}`, "danger");
    }
  }
});

cancelEditButton.addEventListener("click", () => {
  terminerEdition();
  cacherMessage();
});

chargerLivres();
