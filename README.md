# auth-test — Firebase Auth Mock para Cooklink

Servidor Express liviano que actúa como sustituto ad-hoc de Firebase Authentication para desarrollo local. Permite correr el frontend **Gaia** y el backend **Atlas** de Cooklink sin depender de Firebase.

Todo el estado se guarda **en memoria** (se pierde al reiniciar el servidor).

## Requisitos

- Node.js 18+
- pnpm 10+

## Instalación

```bash
pnpm install
```

## Uso

```bash
# Modo desarrollo (hot-reload)
pnpm dev

# Build de producción
pnpm build
pnpm start
```

El servidor corre en `http://localhost:4578`.

---

## Endpoints

### Frontend (`/frontend`) — usado por Gaia

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/frontend/register` | Registra un usuario y devuelve un `idToken` |
| `POST` | `/frontend/login` | Autentica un usuario y devuelve un `idToken` |
| `DELETE` | `/frontend/users/:id` | Elimina un usuario por ID |

#### `POST /frontend/register`
```json
// Body
{ "email": "user@example.com", "password": "secret" }

// Response 201
{ "user": { "id": "0", "email": "user@example.com" }, "idToken": "<uuid>" }
```

#### `POST /frontend/login`
```json
// Body
{ "email": "user@example.com", "password": "secret" }

// Response 200
{ "idToken": "<uuid>" }
```

---

### Backend (`/backend`) — usado por Atlas

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/backend/verify` | Verifica un `idToken` y devuelve el usuario |
| `PUT` | `/backend/password` | Actualiza la contraseña de un usuario |
| `DELETE` | `/backend/users/:id` | Elimina un usuario por ID |

#### `POST /backend/verify`
```json
// Body
{ "idToken": "<uuid>" }

// Response 200
{ "id": "0", "email": "user@example.com" }
```

#### `PUT /backend/password`
```json
// Body
{ "idToken": "<uuid>", "newPassword": "newSecret" }

// Response 200
{ "message": "Password updated successfully" }
```

---

## Flujo típico

```
Gaia  --POST /frontend/register--> auth-test  (crea usuario, devuelve idToken)
Gaia  --POST /frontend/login-----> auth-test  (autentica, devuelve idToken)
Atlas --POST /backend/verify-----> auth-test  (valida idToken, devuelve usuario)
```

## Notas

- Los datos **no persisten** entre reinicios del servidor.
- Los IDs de usuario son enteros autoincrementales (0, 1, 2…).
- Los `idToken` son UUIDs v4 generados en memoria.
- No hay hashing de contraseñas — es solo para desarrollo local.
