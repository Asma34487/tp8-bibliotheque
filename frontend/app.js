const API_URL = 'http://127.0.0.1:8000/api/livres';

const tbody = document.querySelector('#livresTableBody');
const messageBox = document.querySelector('#message');

function afficherMessage(texte, type = 'danger') {
  messageBox.textContent = texte;
  messageBox.className = `alert alert-${type}`;
}

function echapperHTML(valeur) {
  return String(valeur).replace(/[&<>"']/g, caractere => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[caractere]));
}

async function chargerLivres() {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const resultat = await response.json();
    const livres = resultat.data;

    if (livres.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6">Aucun livre enregistré.</td></tr>';
      return;
    }

    tbody.innerHTML = livres.map(livre => `
      <tr>
        <td>${echapperHTML(livre.id)}</td>
        <td>${echapperHTML(livre.titre)}</td>
        <td>${echapperHTML(livre.auteur)}</td>
        <td>${echapperHTML(livre.prix)} DH</td>
        <td>${echapperHTML(livre.quantite)}</td>
        <td>Actions à venir</td>
      </tr>
    `).join('');
  } catch (erreur) {
    afficherMessage(`Impossible de charger le catalogue : ${erreur.message}`);
  }
}

chargerLivres();