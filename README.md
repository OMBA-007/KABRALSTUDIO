<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env.local` file and set the following variables:
   - `GEMINI_API_KEY`: Your Gemini API key (for AI Assistant)
   - `CALENDLY_URL`: Your Calendly appointment URL (format: `https://calendly.com/votre-nom/consultation`)
3. Run the app:
   `npm run dev`

## Configuration Calendly

Pour connecter la page de rendez-vous à Calendly :

1. Créez un compte sur [Calendly](https://calendly.com) si vous n'en avez pas
2. Créez un type de rendez-vous (Event Type) dans votre compte Calendly
3. Copiez l'URL de votre rendez-vous (ex: `https://calendly.com/votre-nom/consultation`)
4. Ajoutez cette URL dans votre fichier `.env.local` :
   ```
   CALENDLY_URL=https://calendly.com/votre-nom/consultation
   ```
5. Redémarrez le serveur de développement

La page de rendez-vous (`/appointment`) affichera automatiquement le widget Calendly avec vos créneaux disponibles.

## Déploiement sur Vercel

Pour déployer le site sur Vercel, consultez le guide détaillé dans [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md).

### Déploiement rapide

1. Créez un compte sur [vercel.com](https://vercel.com)
2. Connectez votre dépôt GitHub
3. Importez votre projet
4. Configurez les variables d'environnement :
   - `GEMINI_API_KEY`
   - `CALENDLY_URL`
5. Déployez !

Le fichier `vercel.json` est déjà configuré pour le déploiement automatique.
