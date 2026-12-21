# TP8 — Gestion d'une bibliothèque

Application de gestion d'une bibliothèque avec une API REST Laravel,
une base MariaDB et une interface HTML, Bootstrap et JavaScript.

## Prérequis

- PHP compatible avec les dépendances du projet
  (projet testé avec PHP 8.5)
- Composer
- MariaDB, par exemple avec XAMPP
- VS Code avec l'extension Live Server
- Postman pour tester l'API

## Installation du backend

1. Démarrer MariaDB et créer une base nommée `tp8_bibliotheque`.
2. Ouvrir un terminal dans le dossier `backend`.
3. Installer et configurer le projet :

```bat
composer install
copy .env.example .env
php artisan key:generate
```

4. Dans `backend/.env`, configurer la connexion MariaDB :
   base `tp8_bibliotheque`, hôte, port, utilisateur et mot de passe locaux.
   Ne pas publier ce fichier.
5. Exécuter :

```bat
php artisan config:clear
php artisan migrate
php artisan serve
```

L'API est accessible par défaut à `http://127.0.0.1:8000/api/livres`.
Laisser le serveur Laravel ouvert.

## Lancement du frontend

Ouvrir `frontend/index.html` avec Live Server dans VS Code.
L'interface utilise `fetch()` pour communiquer avec l'API Laravel.

Si Live Server utilise une autre adresse que celle autorisée par Laravel,
adapter la configuration CORS. L'adresse de l'API utilisée par le frontend
se trouve dans `frontend/app.js`.

## Routes de l'API

| Méthode | Route | Fonction |
|---|---|---|
| GET | `/api/livres` | Lister les livres |
| GET | `/api/livres/{id}` | Consulter un livre |
| POST | `/api/livres` | Ajouter un livre |
| PUT | `/api/livres/{id}` | Modifier tous les champs |
| PATCH | `/api/livres/{id}` | Modifier certains champs |
| DELETE | `/api/livres/{id}` | Supprimer un livre |

Pour les tests Postman, utiliser l'en-tête `Accept: application/json`.
Pour les requêtes avec données JSON, utiliser aussi
`Content-Type: application/json`.