# Guide de Déploiement sur Vercel

## 🚀 Déploiement Rapide

### Méthode 1 : Via l'interface web (Recommandé)

1. **Préparez votre code sur GitHub** :
   ```bash
   # Si vous n'avez pas encore de dépôt Git
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/VOTRE-USERNAME/kabran-studio.git
   git push -u origin main
   ```

2. **Connectez-vous à Vercel** :
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Sign Up" et connectez-vous avec votre compte GitHub

3. **Importez votre projet** :
   - Cliquez sur "Add New Project"
   - Sélectionnez votre dépôt GitHub
   - Vercel détectera automatiquement les paramètres (Vite)

4. **Configurez les variables d'environnement** :
   - Dans la section "Environment Variables", ajoutez :
     - `GEMINI_API_KEY` = votre clé API Gemini
     - `CALENDLY_URL` = votre URL Calendly (ex: `https://calendly.com/votre-nom/consultation`)
   
5. **Déployez** :
   - Cliquez sur "Deploy"
   - Votre site sera en ligne en quelques minutes ! 🎉

### Méthode 2 : Via Vercel CLI

1. **Installez Vercel CLI** :
   ```bash
   npm i -g vercel
   ```

2. **Dans le dossier du projet** :
   ```bash
   cd "/Users/julieyao/Desktop/Kabran Studio Communication_2"
   ```

3. **Déployez** :
   ```bash
   vercel
   ```

4. **Suivez les instructions** :
   - Connectez-vous à votre compte Vercel
   - Sélectionnez votre projet
   - Configurez les variables d'environnement quand demandé

5. **Pour déployer en production** :
   ```bash
   vercel --prod
   ```

## ⚙️ Variables d'environnement à configurer

Sur Vercel, dans "Project Settings" > "Environment Variables", ajoutez :

- **GEMINI_API_KEY** : Votre clé API Google Gemini (pour l'assistant AI)
- **CALENDLY_URL** : Votre URL Calendly (ex: `https://calendly.com/votre-nom/consultation`)

## 📝 Configuration automatique

Le fichier `vercel.json` est déjà configuré avec :
- Build command : `npm run build`
- Output directory : `dist`
- Framework : Vite
- Rewrites pour React Router (toutes les routes redirigent vers `index.html`)

## ✅ Vérification après déploiement

1. Vérifiez que toutes les pages fonctionnent
2. Testez le formulaire de contact
3. Vérifiez que Calendly s'affiche sur `/appointment`
4. Testez le changement de langue
5. Vérifiez l'assistant AI (si configuré)

## 🔄 Mises à jour

Chaque fois que vous poussez du code sur GitHub, Vercel redéploiera automatiquement votre site.

## 🌐 Domaine personnalisé

1. Allez dans "Project Settings" > "Domains"
2. Ajoutez votre domaine personnalisé
3. Suivez les instructions pour configurer les DNS

## 📚 Documentation

- [Documentation Vercel](https://vercel.com/docs)
- [Vercel CLI](https://vercel.com/docs/cli)

