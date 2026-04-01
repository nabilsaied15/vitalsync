# Projet E6 - Suivi de Réalisation
## VitalSync - Chaîne CI/CD Conteneurisée

### Partie 1 - Git et Gestion de Versions

#### Exercice 1 - Initialisation et Structuration du Dépôt
**Choix Technique : GitHub**
*Justification:* J'ai choisi GitHub car c'est la plateforme standard de l'industrie, offrant une excellente intégration avec de nombreux outils DevOps (GitHub Actions, etc.) et une interface utilisateur intuitive pour la gestion des Pull Requests et de la protection de branches.

**.gitignore**
*Contenu:*
```gitignore
node_modules/
.env
.DS_Store
coverage/
*.log
```
*Justifications:*
- `node_modules/`: Les dépendances ne doivent pas être versionnées car elles peuvent être volumineuses et différer selon l'OS; on utilise `package-lock.json` ou `yarn.lock` pour garantir la reproductibilité.
- `.env`: Contient des secrets ou des configurations locales qui ne doivent jamais être partagés publiquement.
- `coverage/`: Les rapports de tests de couverture sont générés dynamiquement par nos outils de test.
- `*.log`: Les fichiers de journaux sont spécifiques à l'exécution de l'instance locale.

**Stratégie de Branches (Gitflow)**
*Justification:* Gitflow est une stratégie robuste pour isoler le code en production (`main`) de celui en développement (`develop`). Les `feature/` branches permettent de travailler sur des fonctionnalités isolées sans perturber la stabilité globale.

**Protection de Branche : main**
*Justification:* J'ai configuré l'interdiction de push direct sur `main` et l'obligation de passer par une Pull Request pour garantir que tout code intégré en production est revu par les pairs et validé.

#### Exercice 2 - Workflow et Résolution de Conflits
**Conventions de Commits : Conventional Commits**
*Justification:* L'utilisation de préfixes comme `feat:`, `fix:`, `chore:`, etc. permet une lecture claire et automatisable de l'historique du projet.

**Merge vs Rebase**
- **Merge**: Fusionne l'historique de deux branches. On le préfère pour l'intégration finale (garde la trace de la fusion).
- **Rebase**: "Réécrit" l'historique en appliquant nos commits au-dessus de la cible. On le préfère au sein de la même branche de feature pour garder un historique linéaire.

### Utilisation de l'IA Générative
- **Outil :** Antigravity / Gemini 1.5 Pro
- **Justification :** Gain de temps sur la génération du squelette initial du projet et aide à la rédaction de justifications techniques rigoureuses.
- **Prompt :** "fait ce projet etape par etape - EFREI – 2026 Épreuve E6 – Chaîne CI/CD conteneurisée [sujet complet]"
- **Adaptation :** Modification des fichiers sources pour correspondre exactement aux spécifications et ajout de justifications contextualisées.
