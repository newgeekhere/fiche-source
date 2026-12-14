# Fiche source

Fiche source est une extension Manifest V3 pour Chrome et Firefox. Quand vous cliquez sur son bouton, elle affiche le titre et le domaine de l’onglet HTTP ou HTTPS actif. Le domaine affiché est uniquement le nom d’hôte : il ne contient ni chemin, ni paramètres, ni fragment.

L’extension ne sauvegarde aucune donnée et n’effectue aucun appel réseau.

## Pourquoi `activeTab` ?

La permission `activeTab` donne accès temporairement au titre et à l’URL de l’onglet lorsque vous cliquez sur le bouton de l’extension. Fiche source n’a pas besoin d’un accès permanent à tous les sites, ni de la permission `tabs`.

## Télécharger les fichiers

1. Sur la page GitHub du dépôt, cliquez sur **Code**, puis sur **Download ZIP**.
2. Décompressez le fichier ZIP.
3. Repérez le dossier extrait qui contient directement `manifest.json`, `popup.html` et `popup.js`. C’est ce dossier qu’il faut utiliser.

Le ZIP téléchargé depuis GitHub contient le code source. Il ne s’installe pas directement comme une extension publiée dans une boutique.

## Charger et retirer l’extension dans Chrome

1. Saisissez `chrome://extensions` dans la barre d’adresse.
2. Activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée** (*Load unpacked*).
4. Sélectionnez le dossier extrait qui contient `manifest.json`.
5. Pour retirer l’extension, retournez sur `chrome://extensions`, trouvez **Fiche source**, puis cliquez sur **Supprimer**.

## Charger et retirer l’extension dans Firefox

1. Saisissez `about:debugging` dans la barre d’adresse.
2. Ouvrez **Ce Firefox**.
3. Cliquez sur **Charger un module complémentaire temporaire** (*Load Temporary Add-on*).
4. Sélectionnez `manifest.json` dans le dossier extrait.
5. Pour retirer le module, cliquez sur **Supprimer** dans `about:debugging`, sous **Ce Firefox**. Le module temporaire disparaît également au redémarrage de Firefox.

## Quatre essais à vérifier dans Chrome et Firefox

1. **Page HTTPS avec titre** : le titre apparaît et le domaine affiché correspond uniquement au nom d’hôte.
2. **Page HTTP avec titre** : le même affichage fonctionne, sans chemin ni paramètres dans le domaine.
3. **Titre vide** : si le titre fourni par l’onglet est vide, le champ Titre affiche « Titre indisponible ».
4. **Page interne du navigateur** : sur `chrome://extensions` ou `about:debugging`, la fenêtre indique d’ouvrir une page HTTP ou HTTPS et n’affiche pas de domaine.
