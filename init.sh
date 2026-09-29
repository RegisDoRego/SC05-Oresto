# Arrêter et supprimer les conteneurs Docker s'ils sont en cours d'exécution
if [ "$(docker compose ps -q)" ]; then
  echo "Arrêt et suppression des conteneurs Docker en cours d'exécution..."
  docker compose down
fi

# Supprimer le répertoire pg-data s'il existe
if [ -d "./pg-data" ]; then
  echo "Suppression du répertoire pg-data..."
  sudo rm -rf ./pg-data
fi

# Installer les dépendances
echo "Installation des dépendances avec npm..."
npm install --prefix ./src

# Exécuter le script de génération de données
echo "Exécution du script de génération de données..."
DEBUG=* node ./src/seeding/generate-seeding.mjs

# Construire et démarrer les conteneurs Docker
echo "Construction et démarrage des conteneurs Docker..."
docker compose up --build