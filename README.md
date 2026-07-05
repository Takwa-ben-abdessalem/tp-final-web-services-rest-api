# TP FINAL Web Services & REST API

API REST réalisée avec **NestJS** pour gérer une ressource `Task`.

## Fonctionnalités

- Initialisation d'un projet NestJS
- Utilisation d'un fichier `.env`
- Ressource `Task`
- Endpoints REST avec méthodes HTTP correctes
- DTO + validation avec `class-validator`
- Middleware d'authentification par token
- Documentation Swagger disponible sur `/api-docs`

## Installation

```bash
npm install
```

Copier ensuite le fichier d'exemple et remplacer le token par une valeur secrète :

```bash
cp .env.example .env
```

## Lancer le projet

```bash
npm run start:dev
```

L'API tourne par défaut sur :

```bash
http://localhost:3000
```

La documentation Swagger est accessible ici :

```bash
http://localhost:3000/api-docs
```

## Token d'accès

Le token est stocké dans le fichier `.env` :

```env
ACCESS_TOKEN=tp-final-secret-token
```

Pour appeler les endpoints `/tasks`, il faut ajouter le header :

```http
Authorization: Bearer tp-final-secret-token
```

ou :

```http
x-access-token: tp-final-secret-token
```

## Endpoints

| Méthode | URI | Description |
|---|---|---|
| GET | `/tasks` | Récupérer la liste des tasks |
| GET | `/tasks/title/:title` | Récupérer une task par son title |
| POST | `/tasks` | Créer une nouvelle task |
| PATCH | `/tasks/:id` | Modifier partiellement une task |
| DELETE | `/tasks/:id` | Supprimer une task par son id |

## Exemples de requêtes

### Créer une task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Authorization: Bearer tp-final-secret-token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Réviser NestJS",
    "startedAt": "2026-07-05T10:00:00.000Z",
    "isCompleted": false
  }'
```

### Récupérer les tasks

```bash
curl -X GET http://localhost:3000/tasks \
  -H "Authorization: Bearer tp-final-secret-token"
```

### Récupérer une task par title

```bash
curl -X GET "http://localhost:3000/tasks/title/Réviser%20NestJS" \
  -H "Authorization: Bearer tp-final-secret-token"
```

### Modifier partiellement une task

```bash
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Authorization: Bearer tp-final-secret-token" \
  -H "Content-Type: application/json" \
  -d '{
    "isCompleted": true
  }'
```

### Supprimer une task

```bash
curl -X DELETE http://localhost:3000/tasks/1 \
  -H "Authorization: Bearer tp-final-secret-token"
```

## Commandes Git

```bash
git init
git add .
git commit -m "Initial commit - TP Final REST API"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/tp-final-web-services-rest-api.git
git push -u origin main
```

## Tests

```bash
npm test
```

## Ajouter le mail demandé sur GitHub

Dans le repo GitHub :

**Settings → Collaborators → Add people → fbamba99@gmail.com**
