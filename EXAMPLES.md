# Exemples d'Utilisation de l'API

## Démarrer l'API

```bash
npm run start:dev
```

L'API sera disponible à `http://localhost:3000`
La documentation Swagger à `http://localhost:3000/api`

---

## 1️⃣ Créer des Étudiants

### Créer le premier étudiant

```bash
curl -X POST http://localhost:3000/etudiant \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jean Dupont"
  }'
```

**Réponse (201 Created):**
```json
{
  "id": 1,
  "name": "Jean Dupont",
  "coursEtudiants": []
}
```

### Créer un deuxième étudiant

```bash
curl -X POST http://localhost:3000/etudiant \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Martin"
  }'
```

**Réponse (201 Created):**
```json
{
  "id": 2,
  "name": "Alice Martin",
  "coursEtudiants": []
}
```

### Créer un troisième étudiant

```bash
curl -X POST http://localhost:3000/etudiant \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Johnson"
  }'
```

---

## 2️⃣ Créer des Cours

### Créer le premier cours

```bash
curl -X POST http://localhost:3000/cours \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "TypeScript Avancé"
  }'
```

**Réponse (201 Created):**
```json
{
  "id": 1,
  "titre": "TypeScript Avancé",
  "coursEtudiants": []
}
```

### Créer un deuxième cours

```bash
curl -X POST http://localhost:3000/cours \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "NestJS Basics"
  }'
```

**Réponse (201 Created):**
```json
{
  "id": 2,
  "titre": "NestJS Basics",
  "coursEtudiants": []
}
```

### Créer un troisième cours

```bash
curl -X POST http://localhost:3000/cours \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Bases de Données SQL"
  }'
```

---

## 3️⃣ Lister Tous les Étudiants

```bash
curl -X GET http://localhost:3000/etudiant
```

**Réponse (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Jean Dupont",
    "coursEtudiants": []
  },
  {
    "id": 2,
    "name": "Alice Martin",
    "coursEtudiants": []
  },
  {
    "id": 3,
    "name": "Bob Johnson",
    "coursEtudiants": []
  }
]
```

## 4️⃣ Lister Tous les Cours

```bash
curl -X GET http://localhost:3000/cours
```

**Réponse (200 OK):**
```json
[
  {
    "id": 1,
    "titre": "TypeScript Avancé",
    "coursEtudiants": []
  },
  {
    "id": 2,
    "titre": "NestJS Basics",
    "coursEtudiants": []
  },
  {
    "id": 3,
    "titre": "Bases de Données SQL",
    "coursEtudiants": []
  }
]
```

---

## 5️⃣ Inscrire des Étudiants aux Cours

### Jean Dupont → TypeScript Avancé

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 1,
    "cours_id": 1,
    "date": "2024-01-15"
  }'
```

**Réponse (201 Created):**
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

### Jean Dupont → NestJS Basics

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 1,
    "cours_id": 2,
    "date": "2024-02-10"
  }'
```

### Alice Martin → TypeScript Avancé

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 2,
    "cours_id": 1,
    "date": "2024-01-15"
  }'
```

### Alice Martin → Bases de Données SQL

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 2,
    "cours_id": 3,
    "date": "2024-03-05"
  }'
```

### Bob Johnson → NestJS Basics

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 3,
    "cours_id": 2,
    "date": "2024-02-10"
  }'
```

### Bob Johnson → Bases de Données SQL

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 3,
    "cours_id": 3,
    "date": "2024-03-05"
  }'
```

---

## 6️⃣ Essayer une Inscription Dupliquée

```bash
curl -X POST http://localhost:3000/inscription \
  -H "Content-Type: application/json" \
  -d '{
    "etudiant_id": 1,
    "cours_id": 1,
    "date": "2024-01-15"
  }'
```

**Réponse (409 Conflict):**
```json
{
  "message": "L'étudiant est déjà inscrit à ce cours",
  "error": "Conflict",
  "statusCode": 409
}
```

---

## 7️⃣ Récupérer un Étudiant avec ses Inscriptions

### Récupérer Jean Dupont

```bash
curl -X GET http://localhost:3000/etudiant/1
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "name": "Jean Dupont",
  "coursEtudiants": [
    {
      "id": 1,
      "date": "2024-01-15",
      "etudiant_id": 1,
      "cours_id": 1,
      "cours": {
        "id": 1,
        "titre": "TypeScript Avancé"
      }
    },
    {
      "id": 2,
      "date": "2024-02-10",
      "etudiant_id": 1,
      "cours_id": 2,
      "cours": {
        "id": 2,
        "titre": "NestJS Basics"
      }
    }
  ]
}
```

---

## 8️⃣ Récupérer un Cours avec ses Inscrits

### Récupérer TypeScript Avancé

```bash
curl -X GET http://localhost:3000/cours/1
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "titre": "TypeScript Avancé",
  "coursEtudiants": [
    {
      "id": 1,
      "date": "2024-01-15",
      "etudiant_id": 1,
      "cours_id": 1,
      "etudiant": {
        "id": 1,
        "name": "Jean Dupont"
      }
    },
    {
      "id": 3,
      "date": "2024-01-15",
      "etudiant_id": 2,
      "cours_id": 1,
      "etudiant": {
        "id": 2,
        "name": "Alice Martin"
      }
    }
  ]
}
```

---

## 9️⃣ Requêtes QueryBuilder Avancées

### Récupérer tous les cours d'un étudiant (QueryBuilder)

```bash
curl -X GET http://localhost:3000/inscription/etudiant/1
```

**Réponse (200 OK):**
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
  },
  {
    "id": 2,
    "date": "2024-02-10",
    "etudiant_id": 1,
    "cours_id": 2,
    "cours": {
      "id": 2,
      "titre": "NestJS Basics"
    }
  }
]
```

### Récupérer tous les inscrits à un cours (QueryBuilder)

```bash
curl -X GET http://localhost:3000/inscription/cours/1
```

**Réponse (200 OK):**
```json
[
  {
    "id": 1,
    "date": "2024-01-15",
    "etudiant_id": 1,
    "cours_id": 1,
    "etudiant": {
      "id": 1,
      "name": "Jean Dupont"
    }
  },
  {
    "id": 3,
    "date": "2024-01-15",
    "etudiant_id": 2,
    "cours_id": 1,
    "etudiant": {
      "id": 2,
      "name": "Alice Martin"
    }
  }
]
```

### Liste OPTIMISÉE des étudiants d'un cours (Sans relations, QueryBuilder brutes)

```bash
curl -X GET http://localhost:3000/inscription/cours/1/etudiants
```

**Réponse (200 OK) - Données brutes, optimisées:**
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

> **Note:** Cette endpoint utilise `getRawMany()` du QueryBuilder pour une performance optimale sans charger les relations

---

## 🔟 Mettre à Jour des Données

### Mettre à jour un étudiant

```bash
curl -X PATCH http://localhost:3000/etudiant/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jean Dupont Jr."
  }'
```

**Réponse (200 OK):**
```json
{
  "id": 1,
  "name": "Jean Dupont Jr.",
  "coursEtudiants": [/* ... */]
}
```

### Mettre à jour un cours

```bash
curl -X PATCH http://localhost:3000/cours/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "TypeScript Avancé - Niveau Expert"
  }'
```

### Mettre à jour la date d'une inscription

```bash
curl -X PATCH http://localhost:3000/inscription/1 \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-20"
  }'
```

---

## 1️⃣1️⃣ Supprimer des Données

### Supprimer une inscription

```bash
curl -X DELETE http://localhost:3000/inscription/1
```

**Réponse (200 OK)**

### Supprimer un cours

```bash
curl -X DELETE http://localhost:3000/cours/1
```

**Réponse (200 OK)**
*Note: Cela supprimera aussi toutes les inscriptions associées (CASCADE)*

### Supprimer un étudiant

```bash
curl -X DELETE http://localhost:3000/etudiant/1
```

**Réponse (200 OK)**
*Note: Cela supprimera aussi toutes les inscriptions associées (CASCADE)*

---

## 🔗 Cas d'Usage Complexes

### Scénario: Afficher le profil complet d'un étudiant

```bash
# 1. Récupérer l'étudiant avec ses inscriptions
curl -X GET http://localhost:3000/etudiant/1 | jq
```

**Résultat:** Jean Dupont est inscrit à TypeScript et NestJS

### Scénario: Afficher tous les étudiants d'un cours

```bash
# 1. Récupérer les inscriptions du cours
curl -X GET http://localhost:3000/inscription/cours/1 | jq '.[] | .etudiant'
```

**Résultat:** 2 étudiants inscrits

### Scénario: Afficher les statistiques (QueryBuilder optimisé)

```bash
# Lister les étudiants d'un cours (sans charger les relations)
curl -X GET http://localhost:3000/inscription/cours/1/etudiants | jq
```

**Résultat:** Liste légère et rapide des noms des étudiants

---

## ⚠️ Codes d'Erreur

| Code | Signification | Exemple |
|------|---------------|---------|
| 201 | Créé avec succès | POST /etudiant |
| 200 | OK | GET /etudiant |
| 400 | Données invalides | Nom trop court |
| 404 | Non trouvé | GET /etudiant/999 |
| 409 | Conflit | Inscription dupliquée |
| 500 | Erreur serveur | Problème base de données |

---

## 📊 Statistiques API

**Après avoir exécuté tous les exemples ci-dessus:**

- **Étudiants:** 3
- **Cours:** 3
- **Inscriptions:** 6
- **Endpoints QueryBuilder utilisés:** 3

---

## 🎯 Prochaines Étapes

1. Ouvrez Swagger UI: `http://localhost:3000/api`
2. Testez chaque endpoint directement
3. Explorez les réponses JSON
4. Essayez vos propres données
5. Consultez les tests E2E pour plus d'exemples

```bash
npm run test:e2e
```

---

**Bon développement! 🚀**
