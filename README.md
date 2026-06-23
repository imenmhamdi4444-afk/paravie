# ParaVie — Parapharmacie en ligne

Site e-commerce parapharmacie (Tunisie). Commande en ligne, paiement à la livraison, espace admin.

## Stack

- **Next.js 16** (App Router)
- **Prisma** + **Supabase** (PostgreSQL)
- **Tailwind CSS**

## Structure du projet

```
src/
├── app/
│   ├── page.tsx              # Accueil
│   ├── catalogue/            # Catalogue produits
│   ├── produit/[id]/         # Fiche produit
│   ├── panier/               # Panier
│   ├── commande/             # Checkout (sans compte obligatoire)
│   ├── connexion/            # Login unique (client + admin)
│   ├── inscription/          # Compte client (optionnel)
│   ├── mon-compte/           # Profil + commandes client
│   ├── admin/
│   │   ├── (protected)/      # Dashboard, produits, commandes
│   │   └── page.tsx          # Redirect
│   └── api/
│       ├── auth/             # Login, register, session
│       ├── orders/           # Commandes client
│       └── admin/            # CRUD produits & commandes
├── components/
│   ├── admin/                # UI admin (tables, nav, modal)
│   ├── auth/                 # Formulaires login/register
│   └── ...                   # Header, Footer, ProductCard
├── contexts/
│   └── CartContext.tsx       # Panier (localStorage)
└── lib/
    ├── auth/                 # Sessions client + admin
    ├── prisma.ts             # Client DB
    ├── constants.ts
    ├── format.ts
    └── types.ts              # Types partagés
```

## Démarrage

```bash
npm install
cp .env.example .env   # remplir DATABASE_URL + DIRECT_URL Supabase
npm run db:setup
npm run dev
```

- Site : http://localhost:3000
- Admin : http://localhost:3000/connexion

## Variables d'environnement

```env
DATABASE_URL=   # Supabase pooler (port 6543)
DIRECT_URL=     # Supabase direct (port 5432)
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build production |
| `npm run db:setup` | Migrations + seed |
| `npm run db:studio` | Prisma Studio |

## Flux

**Client** : Catalogue → Panier → Commande (formulaire) → Confirmation  
**Admin** : Connexion → Dashboard → Produits / Commandes (tableaux)

Compte client **optionnel** — commande possible sans inscription.
