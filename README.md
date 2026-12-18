# ReservationFaculte

Application Laravel 12 + React/TypeScript + Inertia pour réserver des salles et laboratoires. L’interface est en français. Les comptes ordinaires conviennent aux étudiants et enseignants ; les administrateurs gèrent les espaces et traitent les demandes.

## Prérequis

- PHP 8.2 ou plus récent avec `pdo_sqlite`, `mbstring` et `openssl`
- Composer 2
- Node.js 22.12+ et npm (pour Vite 7)

## Installation locale

```powershell
composer install
npm ci
Copy-Item .env.example .env
php -r "touch('database/database.sqlite');"
php artisan key:generate
php artisan migrate --seed
```

Sur macOS/Linux, utilisez `cp .env.example .env` à la place de `Copy-Item`. Le fichier `.env` et la base SQLite locale sont ignorés par Git.

Créez un administrateur avec un mot de passe choisi localement (12 caractères minimum) :

```powershell
php artisan app:create-administrator admin@example.test --name="Administration"
```

La commande demande le mot de passe sans l’afficher. Aucun mot de passe administrateur n’est fourni dans le dépôt. Les comptes créés par le formulaire d’inscription ont le rôle `user`.

## Démarrage

Dans deux terminaux :

```powershell
php artisan serve
```

```powershell
npm run dev
```

Ouvrez `http://127.0.0.1:8000`. Pour servir des assets compilés sans Vite en cours d’exécution, lancez `npm run build`.

## Vérification

```powershell
php artisan test
npm run build
```

Les tests utilisent SQLite en mémoire et ne modifient pas la base locale. Le build exécute aussi la vérification TypeScript.

## Démonstration rapide

1. Connectez-vous en tant qu’administrateur ; ouvrez **Administration · Espaces** pour créer, modifier ou désactiver un espace.
2. Inscrivez un compte ordinaire ; parcourez **Espaces** et cherchez un créneau dans **Disponibilités**.
3. Envoyez une demande depuis un espace disponible. Elle apparaît **En attente** dans **Mes réservations**.
4. Connectez-vous en tant qu’administrateur ; ouvrez **Demandes** et approuvez ou refusez la demande avec une note facultative.
5. Revenez au compte demandeur pour voir le statut, ou annulez une demande active. Le créneau redevient disponible.

Les quatre espaces de démonstration portent des codes `FIC-*` et sont fictifs. Le seeder ne crée aucun compte utilisateur.

## Règles de réservation et concurrence

Les créneaux sont des intervalles semi-ouverts : `09:00–10:00` et `10:00–11:00` sont compatibles. Les demandes **en attente** et **approuvées** bloquent les chevauchements ; les demandes **refusées** et **annulées** libèrent le créneau. La même règle est utilisée pour l’enregistrement et la validation administrateur. Une recherche préalable ne garantit pas un créneau : l’enregistrement le contrôle à nouveau et affiche un message en français si le créneau a été pris.

SQLite utilise ici des transactions `IMMEDIATE` avec un délai d’attente de 5 secondes (`config/database.php`). SQLite n’autorise qu’un écrivain à la fois : le contrôle de conflit et l’insertion sont donc sérialisés. Laravel réessaie jusqu’à cinq fois une transaction en cas de verrouillage. Pour un déploiement à forte concurrence, il faudra évaluer une base serveur et sa stratégie de verrouillage.

## Structure

- `app/Http/Controllers` : pages Inertia et actions HTTP
- `app/Services/ReservationService.php` : contrôle des conflits et transitions
- `app/Support/ReservationRules.php` : validation du créneau
- `app/Console/Commands/CreateAdministrator.php` : création locale d’un administrateur
- `database/migrations`, `database/factories`, `database/seeders` : schéma et données fictives
- `resources/js/Pages`, `resources/js/Components` : interface React
- `tests/Feature/ReservationWorkflowTest.php` : parcours et règles métier

## Limites du MVP

Les étudiants et enseignants partagent le même rôle. Il n’y a pas de notifications externes ; le suivi se fait dans l’application. Les horaires sont interprétés dans le fuseau configuré par `APP_TIMEZONE` (Casablanca par défaut).
