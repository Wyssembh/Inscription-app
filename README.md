# API d'Inscription Étudiant - NestJS avec TypeORM QueryBuilder

Une API complète pour gérer les inscriptions des étudiants aux cours, construite avec NestJS, TypeORM et QueryBuilder.

## 🚀 Démarrage Rapide

### Installation des dépendances

```bash
npm install
```

### Lancer le serveur en développement

```bash
npm run start:dev
```

### Accéder à la documentation Swagger

Ouvrez votre navigateur et allez à: `http://localhost:3000/api`

## 📚 Documentation Swagger

L'API est entièrement documentée avec Swagger UI. Chaque endpoint inclut:
- Description détaillée
- Paramètres et leurs types
- Exemples de requête/réponse
- Codes de statut HTTP possibles

### Essayer les endpoints directement dans Swagger

1. Allez à `http://localhost:3000/api`
2. Cliquez sur chaque endpoint pour voir les détails
3. Utilisez le bouton "Try it out" pour tester
4. Remplissez les paramètres avec les exemples fournis
5. Cliquez "Execute" pour faire la requête

## 🏗️ Architecture

```
src/
├── etudiant/
│   ├── entities/
│   │   └── etudiant.entity.ts       # Entity Etudiant
│   ├── dto/
│   │   ├── create-etudiant.dto.ts
│   │   └── update-etudiant.dto.ts
│   ├── etudiant.service.ts          # Service avec QueryBuilder
│   ├── etudiant.controller.ts       # Controller avec Swagger
│   └── etudiant.module.ts           # Module TypeORM
├── cours/
│   ├── entities/
│   │   └── cour.entity.ts           # Entity Cours
│   ├── dto/
│   │   ├── create-cour.dto.ts
│   │   └── update-cour.dto.ts
│   ├── cours.service.ts             # Service avec QueryBuilder
│   ├── cours.controller.ts          # Controller avec Swagger
│   └── cours.module.ts              # Module TypeORM
├── inscription/
│   ├── entities/
│   │   └── inscription.entity.ts    # Entity d'association
│   ├── dto/
│   │   ├── create-inscription.dto.ts
│   │   └── update-inscription.dto.ts
│   ├── inscription.service.ts       # Service avec QueryBuilder avancé
│   ├── inscription.controller.ts    # Controller avec Swagger
│   └── inscription.module.ts        # Module TypeORM
├── app.module.ts                    # Module racine avec TypeORM config
└── main.ts                          # Point d'entrée
```

## 📡 Endpoints API

### Étudiants

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/etudiant` | Créer un nouvel étudiant |
| GET | `/etudiant` | Récupérer tous les étudiants avec leurs inscriptions |
| GET | `/etudiant/:id` | Récupérer un étudiant spécifique |
| PATCH | `/etudiant/:id` | Mettre à jour un étudiant |
| DELETE | `/etudiant/:id` | Supprimer un étudiant |

### Cours

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/cours` | Créer un nouveau cours |
| GET | `/cours` | Récupérer tous les cours |
| GET | `/cours/:id` | Récupérer un cours spécifique |
| PATCH | `/cours/:id` | Mettre à jour un cours |
| DELETE | `/cours/:id` | Supprimer un cours |

### Inscriptions

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/inscription` | Créer une nouvelle inscription |
| GET | `/inscription` | Récupérer toutes les inscriptions |
| GET | `/inscription/:id` | Récupérer une inscription spécifique |
| GET | `/inscription/etudiant/:etudiant_id` | Récupérer les cours d'un étudiant |
| GET | `/inscription/cours/:cours_id` | Récupérer les inscrits à un cours |
| GET | `/inscription/cours/:cours_id/etudiants` | **QueryBuilder**: Liste des étudiants (sans relations) |
| PATCH | `/inscription/:id` | Mettre à jour une inscription |
| DELETE | `/inscription/:id` | Supprimer une inscription |

## 💡 Exemples d'Utilisation

### 1. Créer un étudiant

```bash
curl -X POST http://localhost:3000/etudiant \
  -H "Content-Type: application/json" \
  -d '{"name":"Jean Dupont"}'
```

**Réponse:**
```json
{
  "id": 1,
  "name": "Jean Dupont",
  "coursEtudiants": []
}
```

### 2. Créer un cours

```bash
curl -X POST http://localhost:3000/cours \
  -H "Content-Type: application/json" \
  -d '{"titre":"TypeScript Avancé"}'
```

**Réponse:**
```json
{
  "id": 1,
  "titre": "TypeScript Avancé",
  "coursEtudiants": []
}
```

### 3. Inscrire un étudiant à un cours

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{"etudiant_id":1,"cours_id":1,"date":"2024-01-15"}'
```

**Réponse:**
```json
{
  "id": 1,
  "date": "2024-01-15",
  "etudiant_id": 1,
  "cours_id": 1,
  "etudiant": {
    "id": 1,
    "name": "Jean Dupont"
  },
  "cours": {
    "id": 1,
    "titre": "TypeScript Avancé"
  }
}
```

### 4. Récupérer les cours d'un étudiant (QueryBuilder)

```bash
curl http://localhost:3000/inscription/etudiant/1
```

**Réponse:**
```json
[
  {
    "id": 1,
    "date": "2024-01-15",
    "etudiant_id": 1,
    "cours_id": 1,
    "cours": {
      "id": 1,
      "titre": "TypeScript Avancé"
    }
  }
]
```

### 5. Récupérer la liste des étudiants d'un cours (QueryBuilder optimisé)

```bash
curl http://localhost:3000/inscription/cours/1/etudiants
```

**Réponse:**
```json
[
  {
    "id": 1,
    "name": "Jean Dupont"
  },
  {
    "id": 2,
    "name": "Alice Martin"
  }
]
```

## 🔍 Utilisation du QueryBuilder

L'API utilise TypeORM QueryBuilder pour optimiser les requêtes SQL:

### Dans EtudiantService

```typescript
// Récupérer un étudiant avec tous ses cours
const etudiant = await this.etudiantRepository
  .createQueryBuilder('etudiant')
  .where('etudiant.id = :id', { id })
  .leftJoinAndSelect('etudiant.coursEtudiants', 'inscription')
  .leftJoinAndSelect('inscription.cours', 'cours')
  .getOne();
```

### Dans InscriptionService

```typescript
// Récupérer les étudiants d'un cours (optimisé)
const etudiants = await this.inscriptionRepository
  .createQueryBuilder('inscription')
  .select('etudiant.id', 'id')
  .addSelect('etudiant.name', 'name')
  .where('inscription.cours_id = :cours_id', { cours_id })
  .innerJoin('inscription.etudiant', 'etudiant')
  .getRawMany();  // getRawMany() pour les données brutes sans relations
```

## 🧪 Tests E2E

Lancer tous les tests:

```bash
npm run test:e2e
```

**Résultat attendu:**
```
Test Files  1 passed (1)
Tests  16 passed (16)
```

Les tests couvrent:
- ✅ CRUD des étudiants
- ✅ CRUD des cours
- ✅ Création d'inscriptions
- ✅ Vérification des doublons
- ✅ Requêtes QueryBuilder avancées
- ✅ Suppression en cascade

## 📋 Structure des Données

### Étudiant
```json
{
  "id": 1,
  "name": "Jean Dupont",
  "coursEtudiants": [/* Array d'Inscriptions */]
}
```

### Cours
```json
{
  "id": 1,
  "titre": "TypeScript Avancé",
  "coursEtudiants": [/* Array d'Inscriptions */]
}
```

### Inscription
```json
{
  "id": 1,
  "date": "2024-01-15",
  "etudiant_id": 1,
  "cours_id": 1,
  "etudiant": {/* Objet Étudiant */},
  "cours": {/* Objet Cours */}
}
```

## ⚙️ Configuration

### Base de données

Par défaut, l'API utilise SQLite en mémoire pour les tests. Pour changer:

**app.module.ts:**
```typescript
TypeOrmModule.forRoot({
  type: 'better-sqlite3',
  database: ':memory:', // ou 'db.sqlite'
  entities: [Etudiant, Cours, Inscription],
  synchronize: true,
  logging: false,
})
```

## 🛠️ Scripts npm

```bash
npm run start          # Lancer en production
npm run start:dev      # Lancer en développement (watch)
npm run build          # Compiler TypeScript
npm run test           # Tests unitaires
npm run test:watch     # Tests en mode watch
npm run test:e2e       # Tests E2E (Swagger)
npm run lint           # Linter le code
```

## 📦 Dépendances principales

- **NestJS 12**: Framework backend
- **TypeORM**: ORM avec QueryBuilder
- **SQLite (better-sqlite3)**: Base de données
- **Swagger (ApiProperty)**: Documentation API
- **Class Validator**: Validation des DTOs
- **Vitest**: Tests E2E

## 🎯 Points clés

1. **QueryBuilder optimisé**: Utilisation de `leftJoinAndSelect` et `innerJoin` pour éviter les requêtes N+1
2. **Validation robuste**: Class Validator sur tous les DTOs
3. **Documentation complète**: Swagger avec exemples pour chaque endpoint
4. **Tests E2E complets**: Couverture de tous les cas d'usage
5. **Gestion d'erreurs**: NotFoundException, ConflictException, ValidationPipe

## 📝 Notes

- Les inscriptions doivent avoir une date au format `YYYY-MM-DD`
- Un étudiant ne peut pas être inscrit deux fois au même cours
- La suppression d'un étudiant ou d'un cours supprime automatiquement les inscriptions associées (CASCADE)
- Tous les endpoints retournent les relations chargées via QueryBuilder

## 🤝 Support

Pour toute question ou problème:
1. Consultez la documentation Swagger: `http://localhost:3000/api`
2. Vérifiez les tests E2E: `npm run test:e2e`
3. Vérifiez les exemples dans ce README

---

**Prêt à utiliser! Accédez à http://localhost:3000/api pour explorer l'API** 🚀
