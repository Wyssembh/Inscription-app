import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('API d\'Inscription Étudiant')
    .setDescription(
      `
      API RESTful complète pour gérer les inscriptions des étudiants aux cours.
      
      **Caractéristiques principales:**
      - ✅ CRUD complet pour Étudiants, Cours et Inscriptions
      - 🔍 QueryBuilder TypeORM optimisé pour les requêtes avancées
      - 📚 Validation robuste avec Class Validator
      - 🧪 Tests E2E complets (16 tests)
      - 📖 Documentation Swagger détaillée avec exemples
      - 🔐 Gestion des relations ManyToOne et OneToMany
      - ⚡ Performance optimisée (pas de requêtes N+1)
      `,
    )
    .setVersion('1.0.0')
    .setContact(
      'Support',
      'https://github.com',
      'support@example.com',
    )
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addServer('http://localhost:3000', 'Développement')
    .addServer('https://api.example.com', 'Production')
    .addTag('Etudiants', 'Endpoints pour gérer les étudiants')
    .addTag('Cours', 'Endpoints pour gérer les cours')
    .addTag('Inscriptions', 'Endpoints pour gérer les inscriptions et QueryBuilder')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
    swaggerOptions: {
      // Options de UI
      persistAuthorization: true,
      docExpansion: 'list', // 'list', 'full', or 'none'
      filter: true,
      showRequestHeaders: true,
      displayOperationId: false,
      displayRequestDuration: true,
      
      // Deep linking
      deepLinking: true,
      
      // Tri
      operationsSorter: 'method', // 'method', 'alpha', or custom function
      tagsSorter: 'alpha',
      
      // Affichage
      presets: [
        'apis',
        'swagger-ui/standalone/preset',
      ],
      layout: 'StandaloneLayout',
      
      // Tryout
      tryItOutEnabled: true,
    },
    
    // CSS personnalisé pour thème
    customCss: `
      /* Topbar */
      .topbar {
        background-color: #1976d2 !important;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      }
      
      .topbar-wrapper {
        background-color: #1565c0 !important;
      }
      
      /* Bloc info */
      .info {
        margin: 30px 0;
        padding: 20px;
        background-color: #f5f5f5;
        border-left: 4px solid #1976d2;
        border-radius: 4px;
      }
      
      .info .title {
        color: #1976d2 !important;
        font-size: 2em !important;
      }
      
      .info .description {
        color: #555;
        line-height: 1.6;
      }
      
      /* Tags */
      .opblock-tag {
        background-color: #f0f0f0 !important;
        border-bottom: 1px solid #ddd;
        padding: 15px 20px;
        font-weight: bold;
        color: #333;
      }
      
      .opblock-tag:hover {
        background-color: #e8e8e8 !important;
      }
      
      /* Opblock GET */
      .opblock.opblock-get {
        background-color: rgba(97, 175, 254, 0.1) !important;
      }
      
      .opblock.opblock-get .opblock-summary {
        border-left: 5px solid #61affe !important;
      }
      
      /* Opblock POST */
      .opblock.opblock-post {
        background-color: rgba(78, 205, 97, 0.1) !important;
      }
      
      .opblock.opblock-post .opblock-summary {
        border-left: 5px solid #4ecd61 !important;
      }
      
      /* Opblock PATCH */
      .opblock.opblock-patch {
        background-color: rgba(255, 193, 7, 0.1) !important;
      }
      
      .opblock.opblock-patch .opblock-summary {
        border-left: 5px solid #ffc107 !important;
      }
      
      /* Opblock DELETE */
      .opblock.opblock-delete {
        background-color: rgba(244, 67, 54, 0.1) !important;
      }
      
      .opblock.opblock-delete .opblock-summary {
        border-left: 5px solid #f44336 !important;
      }
      
      /* Model */
      .model {
        background-color: #fafafa;
        border-left: 4px solid #1976d2;
      }
      
      .model-title {
        color: #1976d2;
        font-weight: bold;
      }
      
      /* Response */
      .response-col_status {
        font-weight: bold;
        color: #333;
      }
      
      .response-col_status.response-col_status_success {
        color: #4ecd61 !important;
      }
      
      .response-col_status.response-col_status_error {
        color: #f44336 !important;
      }
      
      /* Boutons */
      .btn {
        border-radius: 4px;
        font-weight: 600;
      }
      
      .btn-primary {
        background-color: #1976d2 !important;
      }
      
      .btn-primary:hover {
        background-color: #1565c0 !important;
      }
      
      /* Schéma */
      .schema-title {
        color: #1976d2;
        font-weight: bold;
      }
      
      /* Paramètres */
      .parameter__name {
        color: #d84315;
        font-weight: bold;
      }
      
      .parameter__in {
        color: #666;
        font-size: 0.85em;
      }
      
      /* Exemple */
      .example-title {
        color: #333;
        font-weight: bold;
        margin-top: 15px;
      }
      
      /* Code blocks */
      .code-block {
        background-color: #282c34 !important;
        color: #abb2bf;
        border-radius: 4px;
      }
      
      /* Validations */
      .validation-message {
        color: #f44336;
        font-weight: 500;
      }
      
      /* Loading */
      .loading-container {
        background-color: #f5f5f5;
        border-radius: 4px;
        padding: 20px;
      }
    `,
    
    customSiteTitle: 'API Inscription Étudiant - Documentation',
    customfavIcon: 'https://cdn.jsdelivr.net/npm/@nestjs/docs-assets/dist/logo.ico',
  });
}
