# Les Variables d'Environnement

## 1. Qu'est-ce qu'une variable d'environnement ?

Une variable d'environnement est une valeur dynamique stockée par le système d'exploitation qui peut être utilisée par des applications et des scripts pour configurer leur comportement. Elles permettent d'éviter d'inscrire des informations sensibles ou spécifiques à une machine directement dans le code source.

### Variables d'environnement courantes

Voici quelques variables d'environnement importantes :

- **PATH** : Liste des répertoires où le système recherche les exécutables.
- **HOME** (Linux/macOS) / **USERPROFILE** (Windows) : Répertoire personnel de l'utilisateur.
- **TEMP** / **TMP** : Répertoire temporaire du système.
- **SHELL** (Linux/macOS) : Interpréteur de commandes utilisé par l'utilisateur.
- **USERNAME** / **USER** : Nom de l'utilisateur connecté.
- **NODE_ENV** : Spécifie l'environnement de l'application Node.js (ex. : `development`, `production`).

## 2. Transmission des variables d'environnement lors du lancement d'une application

Il est possible de définir des variables d’environnement directement lors du lancement d’une application en ligne de commande.

### Exemple sous Linux/macOS :

```sh
DEBUG=* node index.js
```

Ici, la variable `DEBUG` est définie avec la valeur `*` uniquement pour l’exécution de `index.js`.

### Exemple sous Windows (cmd) :

```cmd
set DEBUG=* & node index.js
```

Ou en PowerShell :

```powershell
$env:DEBUG="*"; node index.js
```

## 3. Définir des variables d'environnement persistantes

Pour éviter de devoir redéfinir les variables à chaque session, elles peuvent être enregistrées de manière persistante.

### Sous Linux/macOS

Les variables peuvent être ajoutées aux fichiers de configuration du shell comme `.bashrc`, `.bash_profile` ou `.zshrc` :

```sh
echo 'export API_KEY="ma_cle_secrete"' >> ~/.bashrc
source ~/.bashrc
```

### Sous Windows

Les variables peuvent être définies de manière permanente via l'interface graphique ou en ligne de commande :

- Via `cmd` :
  ```cmd
  setx API_KEY "ma_cle_secrete"
  ```
- Via PowerShell :
  ```powershell
  [System.Environment]::SetEnvironmentVariable("API_KEY", "ma_cle_secrete", [System.EnvironmentVariableTarget]::User)
  ```
  Après un redémarrage du terminal, la variable sera disponible.

## 4. Les fichiers `.env` et la bibliothèque `dotenv`

Lorsqu'une application nécessite plusieurs variables d’environnement, il est plus pratique d'utiliser un fichier `.env`.

### Exemple d’un fichier `.env` :

```
PORT=3000
DB_USER=root
DB_PASS=secret
```

### Utilisation de `dotenv` dans Node.js

La bibliothèque `dotenv` permet de charger automatiquement les variables du fichier `.env` dans `process.env`.

Installation :

```sh
npm install dotenv
```

Utilisation dans le code :

```javascript
require("dotenv").config();
console.log(process.env.PORT); // Affiche 3000
```

### Support natif des fichiers `.env` dans Node.js

Depuis Node.js 20, il est possible de charger un fichier `.env` sans utiliser `dotenv` en lançant l’application avec :

```sh
node --env-file=.env index.js
```

Cela simplifie la gestion des variables sans dépendances externes.

## Conclusion

Les variables d'environnement sont essentielles pour configurer une application sans exposer d'informations sensibles dans le code. Elles peuvent être définies directement dans le système, passées en argument lors du lancement d’une application ou stockées dans un fichier `.env`, qui peut être lu grâce à `dotenv` ou via le support natif de Node.js.
