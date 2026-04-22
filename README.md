# 🇭🇺 Magyar

## Áttekintés
Az **AutoStock Pro** egy modern, reszponzív **autóalkatrész-nyilvántartó és készletkezelő webalkalmazás**, amely a Web technológiák 2 tárgy féléves beadandójaként készült. A rendszer **Angular + Angular Material** frontendből, **Node.js + Express** backendből és **MongoDB** adatbázisból áll.

A projekt célja egy olyan valós üzleti problémára épülő alkalmazás megvalósítása volt, amely támogatja:
- a hitelesített bejelentkezést,
- az új felhasználók regisztrációját,
- a jogosultságkezelést (`admin` / `user`),
- az autóalkatrészek listázását és keresését,
- az adminisztrátori készletkezelést,
- valamint a felhasználói böngészést és vásárlást.

A rendszer kifejezetten kisebb műhelyek, autószervizek és alkatrészraktárak működését modellezi.

---

> Fontos: az alkalmazás Angular 8 alapú, ezért újabb Node.js verzió mellett a frontend futtatásához szükséges lehet a `NODE_OPTIONS=--openssl-legacy-provider` beállítás.

---

## Technológiák
### Frontend
- Angular 8
- Angular Material
- TypeScript
- RxJS
- Angular Router
- Reactive Forms

### Backend
- Node.js
- Express
- Mongoose
- JWT alapú hitelesítés
- bcryptjs jelszóhash-elés
- CORS
- dotenv

### Adatbázis
- MongoDB / MongoDB Atlas

---

## Fő funkciók
### Hitelesítés és jogosultságkezelés
- bejelentkezés
- regisztráció
- JWT token alapú azonosítás
- `admin` és `user` szerepkörök
- route és API szintű jogosultságvédelem

### Admin funkciók
- alkatrészek listázása
- új alkatrész rögzítése
- alkatrész törlése
- felhasználók listázása
- normál felhasználók törlése

### Felhasználói funkciók
- alkatrészlista böngészése
- keresés név, cikkszám vagy márka alapján
- kategória és állapot szerinti szűrés
- vásárlás indítása (készletcsökkentéssel)

### Készletkezelési funkciók
- cikkszám alapú duplikációvédelem
- minimum készletszint figyelése
- dashboard statisztikai kártyák
- teljes raktárérték számítása
- üres állapotok és vizuális státuszjelzések

---

## Projekt felépítése
```text
inventory-semester-project/
├─ backend/
│  ├─ config/
│  │  └─ db.js
│  ├─ controllers/
│  │  ├─ auth.controller.js
│  │  ├─ product.controller.js
│  │  └─ user.controller.js
│  ├─ middleware/
│  │  ├─ auth.middleware.js
│  │  └─ admin.middleware.js
│  ├─ models/
│  │  ├─ Product.js
│  │  └─ User.js
│  ├─ routes/
│  │  ├─ auth.routes.js
│  │  ├─ product.routes.js
│  │  └─ user.routes.js
│  ├─ server.js
│  ├─ .env.example
│  └─ package.json
├─ frontend/
│  ├─ src/app/
│  │  ├─ core/
│  │  │  ├─ guards/
│  │  │  ├─ interceptors/
│  │  │  └─ services/
│  │  ├─ pages/
│  │  │  ├─ login/
│  │  │  ├─ register/
│  │  │  ├─ products/
│  │  │  ├─ add-product/
│  │  │  └─ users/
│  │  └─ shared/
│  ├─ angular.json
│  └─ package.json
└─ README.md
```

---

## Főbb oldalak
### 1. Bejelentkezés
Modern, kártya-alapú login oldal AutoStock Pro arculattal.

### 2. Regisztráció
Új felhasználói fiók létrehozása. A regisztrált felhasználók automatikusan `user` szerepkört kapnak.

### 3. Alkatrészlista / Dashboard
- statisztikai kártyák
- keresés
- kategória szerinti szűrés
- állapot szűrés
- készletállapot badge-ek

### 4. Új alkatrész felvitele
Csak admin számára elérhető, validációval és cikkszám alapú egyediség-ellenőrzéssel.

### 5. Felhasználók kezelése
Csak admin számára elérhető oldal, ahol a regisztrált felhasználók listázhatók és törölhetők.

---

## Adatmodellek
### User
```js
{
  username: String,
  password: String,
  role: 'admin' | 'user',
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```js
{
  name: String,
  partNumber: String,
  category: String,
  brand: String,
  vehicleCompatibility: String,
  price: Number,
  quantity: Number,
  minStock: Number,
  location: String,
  supplier: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## API végpontok
### Auth
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/auth/me`

### Products
- `GET /api/products`
- `POST /api/products` *(admin)*
- `DELETE /api/products/:id` *(admin)*
- `POST /api/products/:id/purchase`

### Users
- `GET /api/users` *(admin)*
- `DELETE /api/users/:id` *(admin)*

---

## Telepítés és futtatás (lépésről lépésre)
### 1. Projekt kicsomagolása
Csomagold ki a projektet egy tetszőleges mappába.

### 2. MongoDB Atlas kapcsolat beállítása
A `backend/.env` fájlban add meg a MongoDB Atlas kapcsolódási adatokat.

Példa:
```env
PORT=3000
JWT_SECRET=valamilyen_eros_titok
MONGO_URI=mongodb+srv://felhasznalo:jelszo@cluster0.xxxxx.mongodb.net/inventory_semester_db?retryWrites=true&w=majority
```

### 3. Backend indítása
```bash
cd backend
npm install
npm run dev
```

### 4. Frontend indítása
```bash
cd frontend
npm install --legacy-peer-deps
set NODE_OPTIONS=--openssl-legacy-provider
npm start
```

### 5. Böngésző megnyitása
```text
http://localhost:4200
```

---

## Minta adatok
A backend induláskor létrehozza:
- a demo admin felhasználót (`admin / admin123`)
- valamint több minta autóalkatrészt, például:
  - Bosch olajszűrő
  - Brembo első fékbetét
  - NGK gyújtógyertya
  - Hella H7 izzó
  - SKF kerékcsapágy
  - Valeo pollenszűrő

---

## Képernyőképek
A dokumentációhoz készült képernyőfotók a jegyzőkönyvben szerepelnek.

---

## Licenc
Oktatási célra készült projekt. A forráskód beadandó demonstrációs célokat szolgál.