# Cap Stage — React → NestJS → Prisma → MySQL

Application de gestion et de consultation d'offres de stage. Elle suit le workflow de l'exemple « Stages » :

1. React envoie `GET /stages`.
2. Le **Controller** NestJS reçoit la requête et appelle `StagesService.findAll()`.
3. Le **Service** exécute la logique métier et utilise Prisma.
4. **Prisma** traduit `prisma.stage.findMany()` en requête SQL (`SELECT …`).
5. **MySQL** retourne les enregistrements de la table `stages`.
6. Le Controller renvoie le résultat en **JSON** et React affiche la liste.

## Structure

```
stages-app/
├── backend/                  # NestJS + Prisma
│   ├── prisma/schema.prisma  # modèle Stage → table « stages »
│   ├── prisma/seed.ts        # 10 stages d'exemple
│   └── src/
│       ├── prisma/           # PrismaService + PrismaModule (global)
│       └── stages/           # Controller, Service, DTO (validation)
└── frontend/                 # React + Vite
    └── src/
        ├── api.js            # appels HTTP vers l'API
        ├── App.jsx           # état, filtres, CRUD
        └── components/       # Hero, StageRow, StageDialog…
```

## Démarrage

Prérequis : Node.js 20+ et XAMPP.

### 1. Base de données (XAMPP)

1. Ouvre le **XAMPP Control Panel** et démarre **MySQL** (le port par défaut est 3306).
2. Rien à créer à la main : la base `stages_db` est créée automatiquement par Prisma à l'étape suivante.

La configuration par défaut de XAMPP (utilisateur `root`, mot de passe vide) est déjà renseignée dans `backend/.env`. Si tu as défini un mot de passe, adapte la ligne :

```
DATABASE_URL="mysql://root:TON_MOT_DE_PASSE@localhost:3306/stages_db"
```

Tu peux vérifier les données dans phpMyAdmin (http://localhost/phpmyadmin).

### 2. Backend (port 3000)

```bash
cd backend
npm install
npx prisma migrate dev --name init   # crée la table « stages »
npx prisma db seed                   # insère les stages d'exemple
npm run start:dev
```

Test rapide : `curl http://localhost:3000/stages`

### 3. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Ouvre http://localhost:5173.

## API

| Méthode | Route         | Rôle                      |
|---------|---------------|---------------------------|
| GET     | `/stages`     | Liste des stages          |
| GET     | `/stages/:id` | Détail d'un stage         |
| POST    | `/stages`     | Créer un stage            |
| PATCH   | `/stages/:id` | Modifier un stage         |
| DELETE  | `/stages/:id` | Supprimer un stage        |

Corps attendu pour `POST` / `PATCH` : `titre` et `ville` (obligatoires), `entreprise`, `dureeMois` (1 à 24) et `description` (optionnels).

## Configuration

- `backend/.env` : `DATABASE_URL`, `PORT`, `CORS_ORIGIN`
- `frontend/.env` : `VITE_API_URL` (adresse de l'API)
