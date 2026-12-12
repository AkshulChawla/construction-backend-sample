# KGN Construction Management — API Documentation

Generated from **registered Express routes and controller implementations** in this repository. Dummy identifiers only. No secrets, environment values, or customer data.

## Conventions (actual)

| Item | Implementation |
| --- | --- |
| Base path | Most APIs: `/v1/api`. Health/docs also exist at `/`, `/api/health`, `/api-docs` |
| Success helper | `{ success: true, message, data }` via `success()` (200) or `created()` (201) |
| Error helper | `{ success: false, message }` via `error(res, message, status)` |
| JWT middleware | `{ message: "Unauthorized User" }` or `{ message: "Invalid token" }` — **no `success` field** |
| Permission middleware | `{ message: "Insufficient Permissions" }` (403) or `{ message: "Unauthorized" }` (401) — **no `success` field** |
| Header | `Authorization: Bearer <jwt>` |
| Pagination | **Not implemented** on list endpoints except `GET /v1/api/dashboard/recent-activity?limit=` |
| Sorting | Hard-coded in controllers (usually `createdAt desc`). No sort query param |
| Filtering / search | Only where a controller reads `req.query` (documented per endpoint) |

## Authentication

1. `POST /v1/api/auth/login` with `{ login, password }`.
2. Send the returned token as `Authorization: Bearer <token>`.
3. JWT payload used by the server: `id` (user id), `role` (role **name**), `roleId`.

### Public (JWT unless list in `src/app.ts`)

`GET /`, `GET /api/health`, `GET /api-docs*`, `GET /api-docs.json`, `GET /v1/api/health`, `POST /v1/api/auth/login`, `POST /v1/api/auth/signup`, `POST /v1/api/auth/create-password`, `POST /v1/api/ai`, `GET /v1/api/roles-permissions/roles`.

`verify-otp`, `refresh`, and `logout` appear in the unless list but **are not registered routes**.

### Permission names used by `authorize([...])`

`create_projects`, `view_projects`, `update_projects`, `create_material_requests`, `view_material_requests`, `update_material_requests`, `delete_material_requests`, `create_purchase_orders`, `update_purchase_orders`, `delete_purchase_orders`, `create_grn`, `update_grn`, `delete_grn`, `view_inventory`, `issue_inventory`, `manage_vendors`, `create_units`, `update_units`, `delete_units`, `mark_attendance`, `view_attendance`, `create_clients`, `view_clients`, `update_clients`.

BOQ upload has `authorize(['create_boqs'])` **commented out** — JWT only.

Controllers `deleteLabour`, `deleteTeam`, `removeTeamMember`, `unassignProject`, `getUserByRole` exist but are **not mounted** and are omitted.

## Endpoint index by module

### Health (5)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/` | Public |
| GET | `/api/health` | Public |
| GET | `/v1/api/health` | Public |
| GET | `/api-docs` | Public |
| GET | `/api-docs.json` | Public |

### Auth (6)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/auth/signup` | Public |
| POST | `/v1/api/auth/login` | Public |
| POST | `/v1/api/auth/create-password` | Public |
| PUT | `/v1/api/auth/change-admin-password` | JWT + admin role |
| PUT | `/v1/api/auth/change-user-password` | JWT + admin role |
| GET | `/v1/api/auth/me` | JWT |

### Users (7)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/users` | JWT |
| GET | `/v1/api/users/{id}` | JWT |
| PUT | `/v1/api/users/{id}` | JWT |
| POST | `/v1/api/users/labour` | JWT |
| PUT | `/v1/api/users/labour/{id}` | JWT |
| GET | `/v1/api/users/list/labours` | JWT |
| GET | `/v1/api/users/list/managers` | JWT |

### Projects (4)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/projects` | JWT |
| POST | `/v1/api/projects` | JWT + `create_projects` |
| GET | `/v1/api/projects/all` | JWT + `view_projects` |
| PUT | `/v1/api/projects/{id}` | JWT + `update_projects` |

### Teams (5)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/teams` | JWT |
| GET | `/v1/api/teams/all` | JWT |
| POST | `/v1/api/teams/add-member` | JWT |
| PUT | `/v1/api/teams/assign-project` | JWT |
| GET | `/v1/api/teams/members/{teamId}` | JWT |

### Tasks (11)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/tasks` | JWT |
| GET | `/v1/api/tasks` | JWT |
| GET | `/v1/api/tasks/my` | JWT |
| GET | `/v1/api/tasks/created-by-me` | JWT |
| GET | `/v1/api/tasks/{id}` | JWT |
| PUT | `/v1/api/tasks/{id}` | JWT |
| DELETE | `/v1/api/tasks/{id}` | JWT |
| POST | `/v1/api/tasks/{id}/updates` | JWT |
| GET | `/v1/api/tasks/{id}/updates` | JWT |
| GET | `/v1/api/tasks/project/{projectId}/updates` | JWT |
| GET | `/v1/api/tasks/project/{projectId}` | JWT |

### Roles & Permissions (10)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/roles-permissions/roles` | JWT |
| GET | `/v1/api/roles-permissions/roles` | Public |
| GET | `/v1/api/roles-permissions/roles/{id}` | JWT |
| PUT | `/v1/api/roles-permissions/roles/{id}` | JWT |
| DELETE | `/v1/api/roles-permissions/roles/{id}` | JWT |
| POST | `/v1/api/roles-permissions/permissions` | JWT |
| GET | `/v1/api/roles-permissions/permissions` | JWT |
| POST | `/v1/api/roles-permissions/roles/assign-permissions` | JWT |
| DELETE | `/v1/api/roles-permissions/roles/remove-permission` | JWT |
| POST | `/v1/api/roles-permissions/users/assign-role` | JWT |

### Material Requests (10)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/material-requests` | JWT + `create_material_requests` |
| GET | `/v1/api/material-requests` | JWT + `view_material_requests` |
| GET | `/v1/api/material-requests/{id}` | JWT + `view_material_requests` |
| GET | `/v1/api/material-requests/project/{projectId}` | JWT + `view_material_requests` |
| PUT | `/v1/api/material-requests/{id}` | JWT + `update_material_requests` |
| PATCH | `/v1/api/material-requests/{id}/status` | JWT + `update_material_requests` |
| DELETE | `/v1/api/material-requests/{id}` | JWT + `delete_material_requests` |
| POST | `/v1/api/material-requests/{id}/items` | JWT + `update_material_requests` |
| PUT | `/v1/api/material-requests/items/{itemId}` | JWT + `update_material_requests` |
| DELETE | `/v1/api/material-requests/items/{itemId}` | JWT + `update_material_requests` |

### AI (1)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/ai` | Public |

### BOQ (5)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/boq/upload` | JWT |
| GET | `/v1/api/boq/download/{id}` | JWT |
| GET | `/v1/api/boq/project/{projectId}` | JWT |
| GET | `/v1/api/boq/project/{projectId}/file` | JWT |
| GET | `/v1/api/boq/{id}` | JWT |

### Files (6)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/files/upload` | JWT |
| GET | `/v1/api/files/project/{projectId}` | JWT |
| GET | `/v1/api/files/download/{id}` | JWT |
| GET | `/v1/api/files/{id}` | JWT |
| DELETE | `/v1/api/files/{id}` | JWT |
| DELETE | `/v1/api/files` | JWT |

### Purchase Orders (10)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/purchase-orders` | JWT + `create_purchase_orders` |
| GET | `/v1/api/purchase-orders` | JWT |
| GET | `/v1/api/purchase-orders/material-request/{materialRequestId}` | JWT |
| GET | `/v1/api/purchase-orders/{id}` | JWT |
| PUT | `/v1/api/purchase-orders/{id}` | JWT + `update_purchase_orders` |
| PATCH | `/v1/api/purchase-orders/{id}/status` | JWT + `update_purchase_orders` |
| DELETE | `/v1/api/purchase-orders/{id}` | JWT + `delete_purchase_orders` |
| POST | `/v1/api/purchase-orders/{id}/items` | JWT + `update_purchase_orders` |
| PUT | `/v1/api/purchase-orders/items/{itemId}` | JWT + `update_purchase_orders` |
| DELETE | `/v1/api/purchase-orders/items/{itemId}` | JWT + `update_purchase_orders` |

### GRN (9)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/grn` | JWT + `create_grn` |
| GET | `/v1/api/grn` | JWT |
| GET | `/v1/api/grn/purchase-order/{purchaseOrderId}` | JWT |
| GET | `/v1/api/grn/project/{projectId}` | JWT |
| GET | `/v1/api/grn/summary/purchase-order/{purchaseOrderId}` | JWT |
| GET | `/v1/api/grn/{id}` | JWT |
| PUT | `/v1/api/grn/{id}` | JWT + `update_grn` |
| PATCH | `/v1/api/grn/{id}/status` | JWT + `update_grn` |
| DELETE | `/v1/api/grn/{id}` | JWT + `delete_grn` |

### Vendors (9)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/vendors/active` | JWT |
| POST | `/v1/api/vendors` | JWT |
| GET | `/v1/api/vendors` | JWT |
| GET | `/v1/api/vendors/{id}` | JWT |
| GET | `/v1/api/vendors/{id}/stats` | JWT |
| PUT | `/v1/api/vendors/{id}` | JWT |
| PATCH | `/v1/api/vendors/{id}/status` | JWT |
| PATCH | `/v1/api/vendors/{id}/approval-status` | JWT + `manage_vendors` |
| DELETE | `/v1/api/vendors/{id}` | JWT |

### Inventory (5)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/inventory/items` | JWT + `view_inventory` |
| GET | `/v1/api/inventory/stock/project/{projectId}` | JWT + `view_inventory` |
| GET | `/v1/api/inventory/stock/material/{inventoryItemId}` | JWT + `view_inventory` |
| GET | `/v1/api/inventory/movements` | JWT + `view_inventory` |
| POST | `/v1/api/inventory/issue` | JWT + `issue_inventory` |

### Dashboard (3)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/dashboard/stats` | JWT |
| GET | `/v1/api/dashboard/project/{projectId}` | JWT |
| GET | `/v1/api/dashboard/recent-activity` | JWT |

### Attendance (3)

| Method | Path | Auth |
| --- | --- | --- |
| GET | `/v1/api/attendance/project/{projectId}/workers` | JWT + `mark_attendance` |
| POST | `/v1/api/attendance/project/{projectId}` | JWT + `mark_attendance` |
| GET | `/v1/api/attendance/project/{projectId}` | JWT + `view_attendance` |

### Units (5)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/units` | JWT + `create_units` |
| GET | `/v1/api/units` | JWT |
| PUT | `/v1/api/units/{id}` | JWT + `update_units` |
| PATCH | `/v1/api/units/{id}/status` | JWT + `update_units` |
| DELETE | `/v1/api/units/{id}` | JWT + `delete_units` |

### Clients (4)

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/v1/api/clients` | JWT + `create_clients` |
| GET | `/v1/api/clients` | JWT + `view_clients` |
| GET | `/v1/api/clients/{id}` | JWT + `view_clients` |
| PUT | `/v1/api/clients/{id}` | JWT + `update_clients` |

---

## Health

### GET `/`

API root

Public liveness response. Actual implementation returns a JSON object (not a string) with swagger links.

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
{
  "message": "🚀 API is running",
  "swagger": "/api-docs",
  "openapi": "/api-docs.json"
}
```

**Error examples**

### GET `/api/health`

Process health check

Public JSON string. Catch block also returns HTTP 200 with "Backend is Down" — it does not return 5xx.

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
"🚀 Backend is healthy"
```

**Error examples**

### GET `/v1/api/health`

API and database health

Runs SELECT 1 against PostgreSQL. Public (JWT unless list).

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
{
  "status": "ok",
  "database": "connected",
  "swagger": "/api-docs",
  "openapi": "/api-docs.json"
}
```

**Error examples**

503:

```json
{
  "status": "error",
  "database": "disconnected"
}
```

### GET `/api-docs`

Swagger UI

Serves Swagger UI HTML. Public.

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
"<html>Swagger UI</html>"
```

**Error examples**

### GET `/api-docs.json`

OpenAPI JSON used by in-app Swagger UI

Returns the in-repo swagger spec object. Public. This documentation package is generated from controllers, not from that file alone.

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
{
  "openapi": "3.0.3",
  "info": {
    "title": "KGN Construction Management API"
  }
}
```

**Error examples**

## Auth

### POST `/v1/api/auth/signup`

Register a user

Creates User + Auth. Login is stored as the new user email even if loginWith is PHONE. Duplicate check uses Auth.login matching email OR phone. Duplicate response does not use the standard {success:false} envelope.

**Auth:** Public (JWT unless).

**Request body** (`application/json`)

Required: `email`, `password`, `name`, `phone`, `gender`, `roleId`

```json
{
  "email": "jane.manager@example.com",
  "password": "Password123",
  "name": "Jane Manager",
  "phone": "+910000000001",
  "gender": "female",
  "roleId": "clxrole001",
  "dateOfBirth": "1990-01-15",
  "loginWith": "EMAIL"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Signup successful",
  "data": {
    "id": "clxuser001",
    "email": "jane.manager@example.com",
    "role": null,
    "name": "Jane Manager"
  }
}
```

**Error examples**

400:

```json
{
  "message": "User already exists with this Email / Phone"
}
```

400:

```json
{
  "success": false,
  "message": "Internal server error"
}
```

- role on the 201 payload is the Prisma relation; it is not included in the create, so it is typically null.

### POST `/v1/api/auth/login`

Login and receive JWT

Compares bcrypt hash. JWT payload: { id, role (role.name), roleId }. Response data is only { token }.

**Auth:** Public (JWT unless).

**Request body** (`application/json`)

Required: `login`, `password`

```json
{
  "login": "jane.manager@example.com",
  "password": "Password123"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt>"
  }
}
```

**Error examples**

401:

```json
{
  "success": false,
  "message": "Invalid login or password"
}
```

400:

```json
{
  "success": false,
  "message": "Login failed"
}
```

- Dummy token placeholder only. Never a real secret.

### POST `/v1/api/auth/create-password`

Set password for an existing auth userId

Public unless-path. Updates Auth.password by userId. Returns 201 with no data field usage besides envelope (data omitted).

**Auth:** Public (JWT unless).

**Request body** (`application/json`)

Required: `password`, `userId`

```json
{
  "password": "Password123",
  "userId": "clxuser001"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Password Created"
}
```

**Error examples**

400:

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

### PUT `/v1/api/auth/change-admin-password`

Change the current admin password

Requires JWT. Controller also requires req.role === "admin". Needs currentPassword.

**Auth:** Requires `Authorization: Bearer <jwt>`. Controller requires `req.role === "admin"`.

**Request body** (`application/json`)

Required: `currentPassword`, `newPassword`

```json
{
  "currentPassword": "OldPass123",
  "newPassword": "NewPass123"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Admin password changed successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "success": false,
  "message": "Only admin can change admin password"
}
```

400:

```json
{
  "success": false,
  "message": "Current password and new password are required"
}
```

400:

```json
{
  "success": false,
  "message": "New password must be at least 6 characters"
}
```

404:

```json
{
  "success": false,
  "message": "Auth record not found"
}
```

401:

```json
{
  "success": false,
  "message": "Current password is incorrect"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to change admin password"
}
```

### PUT `/v1/api/auth/change-user-password`

Admin sets another user password

Requires JWT + req.role === "admin". Cannot target the admin own userId.

**Auth:** Requires `Authorization: Bearer <jwt>`. Controller requires `req.role === "admin"`.

**Request body** (`application/json`)

Required: `userId`, `newPassword`

```json
{
  "userId": "clxuser002",
  "newPassword": "NewPass123"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "User password changed successfully",
  "data": {
    "id": "clxuser002",
    "name": "Site Engineer",
    "email": "engineer@example.com"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "success": false,
  "message": "Only admin can change a user password"
}
```

400:

```json
{
  "success": false,
  "message": "User ID and new password are required"
}
```

400:

```json
{
  "success": false,
  "message": "Use change-admin-password to update your own password"
}
```

404:

```json
{
  "success": false,
  "message": "User not found"
}
```

404:

```json
{
  "success": false,
  "message": "Auth record not found for this user"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to change user password"
}
```

### GET `/v1/api/auth/me`

Current authenticated user

Loads User with Auth.loginWith and role. Flattens permissions onto the top-level object.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "User details fetched",
  "data": {
    "id": "clxuser001",
    "email": "jane.manager@example.com",
    "name": "Jane Manager",
    "phone": "+910000000001",
    "gender": "female",
    "dateOfBirth": "1990-01-15",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "roleId": "clxrole001",
    "Auth": {
      "loginWith": "EMAIL"
    },
    "role": {
      "id": "clxrole001",
      "name": "manager"
    },
    "permissions": [
      {
        "id": "clxperm001",
        "name": "view_projects"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Failed to get user"
}
```

## Users

### GET `/v1/api/users`

List users

findMany with Auth {id, loginWith} and role {id, name}, orderBy createdAt desc. No pagination.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    {
      "id": "clxuser001",
      "email": "jane.manager@example.com",
      "name": "Jane Manager",
      "phone": "+910000000001",
      "gender": "female",
      "dateOfBirth": "1990-01-15",
      "status": "ACTIVE",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "roleId": "clxrole001",
      "Auth": {
        "id": "clxauth001",
        "loginWith": "EMAIL"
      },
      "role": {
        "id": "clxrole001",
        "name": "manager"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/users/{id}`

Get user by id

findUnique with no includes — Prisma User columns only.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | User id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "User fetched",
  "data": {
    "id": "clxuser001",
    "email": "jane.manager@example.com",
    "name": "Jane Manager",
    "phone": "+910000000001",
    "gender": "female",
    "dateOfBirth": "1990-01-15",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "roleId": "clxrole001"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "User not found"
}
```

### PUT `/v1/api/users/{id}`

Update user

Passes req.body straight to prisma.user.update. Returns HTTP 201 (created helper), not 200.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | User id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "name": "Jane Manager",
  "gender": "female"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "clxuser001",
    "email": "jane.manager@example.com",
    "name": "Jane Manager",
    "phone": "+910000000001",
    "gender": "female",
    "dateOfBirth": "1990-01-15",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "roleId": "clxrole001"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/users/labour`

Create labour

addedbyId is set from JWT userId.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "Ravi Kumar",
  "phone": "+910000000010",
  "email": "ravi.labour@example.com",
  "skills": [
    "masonry",
    "steel"
  ],
  "experience": "5 years"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Labour added successfully",
  "data": {
    "id": "clxlabour001",
    "name": "Ravi Kumar",
    "phone": "+910000000010",
    "email": "ravi.labour@example.com",
    "skills": [
      "masonry",
      "steel"
    ],
    "experience": "5 years",
    "status": "ACTIVE",
    "addedbyId": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### PUT `/v1/api/users/labour/{id}`

Update labour

Spreads req.body and overwrites addedbyId with the current JWT user.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Labour id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "name": "Ravi Kumar",
  "skills": [
    "masonry"
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Labour updated successfully",
  "data": {
    "id": "clxlabour001",
    "name": "Ravi Kumar",
    "phone": "+910000000010",
    "email": "ravi.labour@example.com",
    "skills": [
      "masonry"
    ],
    "experience": "5 years",
    "status": "ACTIVE",
    "addedbyId": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/users/list/labours`

List labours

Includes addedBy {id, name}. No pagination.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Labours fetched successfully",
  "data": [
    {
      "id": "clxlabour001",
      "name": "Ravi Kumar",
      "phone": "+910000000010",
      "email": "ravi.labour@example.com",
      "skills": [
        "masonry",
        "steel"
      ],
      "experience": "5 years",
      "status": "ACTIVE",
      "addedbyId": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "addedBy": {
        "id": "clxuser001",
        "name": "Jane Manager"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/users/list/managers`

List users whose role.name is manager

No includes. Users with other roles are excluded.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Managers fetched successfully",
  "data": [
    {
      "id": "clxuser001",
      "email": "jane.manager@example.com",
      "name": "Jane Manager",
      "phone": "+910000000001",
      "gender": "female",
      "dateOfBirth": "1990-01-15",
      "status": "ACTIVE",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "roleId": "clxrole001"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

## Projects

### GET `/v1/api/projects`

Projects managed or created by the current user

Query projectType=managed|created. Omitted: OR of managerId or createdById. Adds progress, completedTasks, totalTasks and strips tasks. getMyProjects uses 0 progress when totalTasks is 0.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectType | no | Optional filter. Any other/omitted value uses OR managed+created. |

**Successful response (200)**

```json
{
  "success": true,
  "message": "My Projects Fetched",
  "data": [
    {
      "id": "clxproj001",
      "createdById": "clxuser001",
      "name": "Sunrise Tower",
      "budget": "50000000",
      "location": "Pune",
      "projectId": "PROJ-SITE-4821",
      "teamId": "clxteam001",
      "description": "Residential high-rise",
      "startDate": "2026-01-01T00:00:00.000Z",
      "endDate": "2027-12-31T00:00:00.000Z",
      "status": "NOTSTARTED",
      "managerId": "clxuser001",
      "clientId": "clxclient001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "manager": {
        "id": "clxuser001",
        "name": "Jane Manager"
      },
      "client": {
        "id": "clxclient001",
        "name": "Sunrise Developers",
        "contactPerson": "Amit Shah",
        "phone": "+910000000200",
        "email": "amit@sunrise.example.com"
      },
      "team": {
        "id": "clxteam001",
        "name": "Site A Crew",
        "TeamPeoples": [
          {
            "labour": {
              "id": "clxlabour001",
              "name": "Ravi Kumar"
            }
          }
        ]
      },
      "progress": 50,
      "completedTasks": 1,
      "totalTasks": 2
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/projects`

Create project

Generates unique projectId like PROJ-XXXX-NNNN. Optional clientId must exist and be ACTIVE.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_projects`.

**Request body** (`application/json`)

Required: `name`, `description`, `startDate`, `endDate`, `budget`, `location`

```json
{
  "name": "Sunrise Tower",
  "description": "Residential high-rise",
  "startDate": "2026-01-01T00:00:00.000Z",
  "endDate": "2027-12-31T00:00:00.000Z",
  "managerId": "clxuser001",
  "teamId": "clxteam001",
  "clientId": "clxclient001",
  "budget": "50000000",
  "location": "Pune"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Project Created!",
  "data": {
    "id": "clxproj001",
    "createdById": "clxuser001",
    "name": "Sunrise Tower",
    "budget": "50000000",
    "location": "Pune",
    "projectId": "PROJ-SITE-4821",
    "teamId": "clxteam001",
    "description": "Residential high-rise",
    "startDate": "2026-01-01T00:00:00.000Z",
    "endDate": "2027-12-31T00:00:00.000Z",
    "status": "NOTSTARTED",
    "managerId": "clxuser001",
    "clientId": "clxclient001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Client not found"
}
```

400:

```json
{
  "success": false,
  "message": "Client must be ACTIVE to be attached to a project"
}
```

### GET `/v1/api/projects/all`

List all projects

Same includes as my-projects. Actual progress formula is (completed/total)*100 with no zero-task guard, so progress can be NaN when a project has no tasks.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_projects`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "All Projects Fetched",
  "data": [
    {
      "id": "clxproj001",
      "createdById": "clxuser001",
      "name": "Sunrise Tower",
      "budget": "50000000",
      "location": "Pune",
      "projectId": "PROJ-SITE-4821",
      "teamId": "clxteam001",
      "description": "Residential high-rise",
      "startDate": "2026-01-01T00:00:00.000Z",
      "endDate": "2027-12-31T00:00:00.000Z",
      "status": "NOTSTARTED",
      "managerId": "clxuser001",
      "clientId": "clxclient001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "manager": {
        "id": "clxuser001",
        "name": "Jane Manager"
      },
      "client": {
        "id": "clxclient001",
        "name": "Sunrise Developers",
        "contactPerson": "Amit Shah",
        "phone": "+910000000200",
        "email": "amit@sunrise.example.com"
      },
      "team": {
        "id": "clxteam001",
        "name": "Site A Crew",
        "TeamPeoples": [
          {
            "labour": {
              "id": "clxlabour001",
              "name": "Ravi Kumar"
            }
          }
        ]
      },
      "progress": 50,
      "completedTasks": 1,
      "totalTasks": 2
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

### PUT `/v1/api/projects/{id}`

Update project

prisma.projects.update with the full req.body. Success envelope has no data.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_projects`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Project row id (not projectId code) |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "name": "Sunrise Tower Phase 2",
  "clientId": "clxclient001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project updated successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Client not found"
}
```

400:

```json
{
  "success": false,
  "message": "Client must be ACTIVE to be attached to a project"
}
```

## Teams

### POST `/v1/api/teams`

Create team

Creates team then createMany TeamPeoples from labourIds. Empty labourIds still 201 with message Team Created with no members.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`, `leadId`, `description`

```json
{
  "name": "Site A Crew",
  "leadId": "clxuser001",
  "description": "Tower A labour crew",
  "labourIds": [
    "clxlabour001"
  ]
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Team Site A Crew created with 1 members",
  "data": {
    "id": "clxteam001",
    "name": "Site A Crew",
    "description": "Tower A labour crew",
    "leadId": "clxuser001",
    "status": "ACTIVE",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/teams/all`

List teams

Includes lead {id,name} and _count.TeamPeoples. No pagination.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Team Fetched",
  "data": [
    {
      "id": "clxteam001",
      "name": "Site A Crew",
      "description": "Tower A labour crew",
      "leadId": "clxuser001",
      "status": "ACTIVE",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "lead": {
        "id": "clxuser001",
        "name": "Jane Manager"
      },
      "_count": {
        "TeamPeoples": 1
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/teams/add-member`

Add labours to a team

Body field is labourIds (array), not labourId. createMany return value is Prisma BatchPayload { count }.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `labourIds`, `teamId`

```json
{
  "labourIds": [
    "clxlabour002"
  ],
  "teamId": "clxteam001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Team members added",
  "data": {
    "count": 1
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

- OpenAPI/swagger historically documented labourId+teamId; implementation uses labourIds[].

### PUT `/v1/api/teams/assign-project`

Set project.teamId

Updates Projects.teamId. Success has no data. teamId is unique on Projects so assigning a team already linked to another project fails at the DB and returns the generic 400.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `projectId`, `teamId`

```json
{
  "projectId": "clxproj001",
  "teamId": "clxteam001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project Assigned to team"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/teams/members/{teamId}`

List labour members of a team

Maps TeamPeoples to labour {id,name} only.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| teamId | yes | Team id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Team members fetched",
  "data": [
    {
      "id": "clxlabour001",
      "name": "Ravi Kumar"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Team ID is required"
}
```

## Tasks

### POST `/v1/api/tasks`

Create task

assignedToIds required (or legacy assignedToId). Connects many labours. createdById from JWT.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`, `description`, `dueDate`, `projectId`, `assignedToIds`

```json
{
  "name": "Foundation excavation",
  "description": "Excavate as per drawing",
  "dueDate": "2026-12-01T00:00:00.000Z",
  "projectId": "clxproj001",
  "assignedToIds": [
    "clxlabour001"
  ],
  "priority": "HIGH",
  "status": "NOTSTARTED",
  "taskProgress": 0
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "clxtask001",
    "name": "Foundation excavation",
    "description": "Excavate as per drawing",
    "dueDate": "2026-12-01T00:00:00.000Z",
    "priority": "HIGH",
    "taskProgress": 0,
    "status": "NOTSTARTED",
    "projectId": "clxproj001",
    "attachments": [],
    "updates": [],
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "assignedTo": [
      {
        "id": "clxlabour001",
        "name": "Ravi Kumar"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Missing required fields: name, description, dueDate, projectId"
}
```

400:

```json
{
  "success": false,
  "message": "assignedToIds must include at least one valid labour id"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

404:

```json
{
  "success": false,
  "message": "One or more assignee ids are invalid"
}
```

### GET `/v1/api/tasks`

List all tasks

Includes assignedTo {id,name} and project {id,name}. No pagination/filter.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Tasks fetched successfully",
  "data": [
    {
      "id": "clxtask001",
      "name": "Foundation excavation",
      "description": "Excavate as per drawing",
      "dueDate": "2026-12-01T00:00:00.000Z",
      "priority": "HIGH",
      "taskProgress": 40,
      "status": "INPROGRESS",
      "projectId": "clxproj001",
      "attachments": [],
      "updates": [],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "assignedTo": [
        {
          "id": "clxlabour001",
          "name": "Ravi Kumar"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/tasks/my`

Tasks assigned to the current user id

Filters assignedTo some id = req.userId. Implementation compares labour ids to the JWT user id, so this only returns rows if a labour row shares the same id as the user.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "My tasks fetched successfully",
  "data": [
    {
      "id": "clxtask001",
      "name": "Foundation excavation",
      "description": "Excavate as per drawing",
      "dueDate": "2026-12-01T00:00:00.000Z",
      "priority": "HIGH",
      "taskProgress": 40,
      "status": "INPROGRESS",
      "projectId": "clxproj001",
      "attachments": [],
      "updates": [],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "assignedTo": [
        {
          "id": "clxlabour001",
          "name": "Ravi Kumar"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/tasks/created-by-me`

Tasks created by current user

where createdById = JWT user. Includes assignedTo only (no project).

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Tasks created by me fetched successfully",
  "data": [
    {
      "id": "clxtask001",
      "name": "Foundation excavation",
      "description": "Excavate as per drawing",
      "dueDate": "2026-12-01T00:00:00.000Z",
      "priority": "HIGH",
      "taskProgress": 40,
      "status": "INPROGRESS",
      "projectId": "clxproj001",
      "attachments": [],
      "updates": [],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "assignedTo": [
        {
          "id": "clxlabour001",
          "name": "Ravi Kumar"
        }
      ]
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/tasks/{id}`

Get task

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Task id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Task fetched successfully",
  "data": {
    "id": "clxtask001",
    "name": "Foundation excavation",
    "description": "Excavate as per drawing",
    "dueDate": "2026-12-01T00:00:00.000Z",
    "priority": "HIGH",
    "taskProgress": 40,
    "status": "INPROGRESS",
    "projectId": "clxproj001",
    "attachments": [],
    "updates": [],
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "assignedTo": [
      {
        "id": "clxlabour001",
        "name": "Ravi Kumar"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Task not found"
}
```

### PUT `/v1/api/tasks/{id}`

Update task

Partial update. updates if sent must be a non-empty string and is pushed onto the updates array. assignedToIds replaces the set.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Task id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "status": "INPROGRESS",
  "taskProgress": 40,
  "assignedToIds": [
    "clxlabour001"
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "id": "clxtask001",
    "name": "Foundation excavation",
    "description": "Excavate as per drawing",
    "dueDate": "2026-12-01T00:00:00.000Z",
    "priority": "HIGH",
    "taskProgress": 40,
    "status": "INPROGRESS",
    "projectId": "clxproj001",
    "attachments": [],
    "updates": [],
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "assignedTo": [
      {
        "id": "clxlabour001",
        "name": "Ravi Kumar"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Task not found"
}
```

400:

```json
{
  "success": false,
  "message": "updates must be a non-empty string"
}
```

### DELETE `/v1/api/tasks/{id}`

Delete task

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Task id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": null
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Task not found"
}
```

### POST `/v1/api/tasks/{id}/updates`

Add daily progress report

JSON or multipart. Images optional, max 10, image/* only, 10MB each. Stored S3 URLs are replaced with signed view URLs in the response.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Task id |

**Request body** (`multipart/form-data`)

Required: `reportDate`, `progressUpdate`

```json
{
  "reportDate": "13/11/2026",
  "progressUpdate": "Completed 40% of excavation",
  "images": "(binary)"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Daily report added successfully",
  "data": {
    "id": "clxupd001",
    "taskId": "clxtask001",
    "reportDate": "2026-11-12T00:00:00.000Z",
    "progressUpdate": "Completed 40% of excavation",
    "images": [
      "https://signed.example.com/task-updates/img1.jpg?X-Amz-Signature=dummy"
    ],
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Missing required fields: reportDate and progressUpdate"
}
```

400:

```json
{
  "success": false,
  "message": "reportDate must be a valid date"
}
```

404:

```json
{
  "success": false,
  "message": "Task not found"
}
```

400:

```json
{
  "success": false,
  "message": "Maximum 10 images allowed"
}
```

400:

```json
{
  "success": false,
  "message": "Each image must be 10MB or smaller"
}
```

### GET `/v1/api/tasks/{id}/updates`

List daily reports for a task

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Task id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Task daily reports fetched successfully",
  "data": [
    {
      "id": "clxupd001",
      "taskId": "clxtask001",
      "reportDate": "2026-11-12T00:00:00.000Z",
      "progressUpdate": "Completed 40% of excavation",
      "images": [
        "https://signed.example.com/task-updates/img1.jpg?X-Amz-Signature=dummy"
      ],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Task not found"
}
```

### GET `/v1/api/tasks/project/{projectId}/updates`

All daily reports in a project

Includes nested task {id,name,status,taskProgress}. Images signed.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project daily reports fetched successfully",
  "data": [
    {
      "id": "clxupd001",
      "taskId": "clxtask001",
      "reportDate": "2026-11-12T00:00:00.000Z",
      "progressUpdate": "Completed 40% of excavation",
      "images": [
        "https://signed.example.com/task-updates/img1.jpg?X-Amz-Signature=dummy"
      ],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "task": {
        "id": "clxtask001",
        "name": "Foundation excavation",
        "status": "INPROGRESS",
        "taskProgress": 40
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

### GET `/v1/api/tasks/project/{projectId}`

Tasks for a project

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Tasks fetched successfully",
  "data": [
    {
      "id": "clxtask001",
      "name": "Foundation excavation",
      "description": "Excavate as per drawing",
      "dueDate": "2026-12-01T00:00:00.000Z",
      "priority": "HIGH",
      "taskProgress": 40,
      "status": "INPROGRESS",
      "projectId": "clxproj001",
      "attachments": [],
      "updates": [],
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "assignedTo": [
        {
          "id": "clxlabour001",
          "name": "Ravi Kumar"
        }
      ]
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

## Roles & Permissions

### POST `/v1/api/roles-permissions/roles`

Create role

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "supervisor",
  "description": "Site supervisor"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Role created successfully",
  "data": {
    "id": "clxrole001",
    "name": "supervisor",
    "description": "Site supervisor",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Role already exists"
}
```

### GET `/v1/api/roles-permissions/roles`

List roles

Public GET (JWT unless). Includes permissions.permission and _count.users.

**Auth:** Public (JWT unless).

**Successful response (200)**

```json
{
  "success": true,
  "message": "Roles fetched successfully",
  "data": [
    {
      "id": "clxrole001",
      "name": "manager",
      "description": "Project manager",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "permissions": [
        {
          "id": "clxrp001",
          "roleId": "clxrole001",
          "permissionId": "clxperm001",
          "permission": {
            "id": "clxperm001",
            "name": "view_projects",
            "description": "View all projects",
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        }
      ],
      "_count": {
        "users": 2
      }
    }
  ]
}
```

**Error examples**

### GET `/v1/api/roles-permissions/roles/{id}`

Get role

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Role id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Role fetched successfully",
  "data": {
    "id": "clxrole001",
    "name": "manager",
    "description": "Project manager",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "permissions": [
      {
        "id": "clxrp001",
        "roleId": "clxrole001",
        "permissionId": "clxperm001",
        "permission": {
          "id": "clxperm001",
          "name": "view_projects",
          "description": "View all projects",
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      }
    ],
    "users": [
      {
        "id": "clxuser001",
        "name": "Jane Manager",
        "email": "jane.manager@example.com"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Role not found"
}
```

### PUT `/v1/api/roles-permissions/roles/{id}`

Update role

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Role id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "name": "manager",
  "description": "Updated"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Role updated successfully",
  "data": {
    "id": "clxrole001",
    "name": "manager",
    "description": "Updated",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### DELETE `/v1/api/roles-permissions/roles/{id}`

Delete role

Blocked if any user has the role or any RolePermission rows exist.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Role id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Role deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Role is assigned to a user"
}
```

400:

```json
{
  "success": false,
  "message": "Role is assigned to a permission"
}
```

### POST `/v1/api/roles-permissions/permissions`

Create permission

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "view_clients",
  "description": "View clients"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Permission created successfully",
  "data": {
    "id": "clxperm001",
    "name": "view_clients",
    "description": "View clients",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Permission already exists"
}
```

### GET `/v1/api/roles-permissions/permissions`

List permissions

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Permissions fetched successfully",
  "data": [
    {
      "id": "clxperm001",
      "name": "view_projects",
      "description": "View all projects",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/roles-permissions/roles/assign-permissions`

Replace role permissions

Deletes all RolePermission for roleId then createMany. Returns Prisma BatchPayload.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `roleId`, `permissionIds`

```json
{
  "roleId": "clxrole001",
  "permissionIds": [
    "clxperm001"
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Permissions assigned to role successfully",
  "data": {
    "count": 1
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### DELETE `/v1/api/roles-permissions/roles/remove-permission`

Remove one permission from a role

JSON body on DELETE. deleteMany by roleId+permissionId.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `roleId`, `permissionId`

```json
{
  "roleId": "clxrole001",
  "permissionId": "clxperm001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Permission removed from role successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/roles-permissions/users/assign-role`

Assign role to user

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `userId`, `roleId`

```json
{
  "userId": "clxuser001",
  "roleId": "clxrole001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Role assigned to user successfully",
  "data": {
    "id": "clxuser001",
    "email": "jane.manager@example.com",
    "name": "Jane Manager",
    "phone": "+910000000001",
    "gender": "female",
    "dateOfBirth": "1990-01-15",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "roleId": "clxrole001",
    "role": {
      "id": "clxrole001",
      "name": "manager",
      "description": "Project manager",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "permissions": [
        {
          "id": "clxrp001",
          "roleId": "clxrole001",
          "permissionId": "clxperm001",
          "permission": {
            "id": "clxperm001",
            "name": "view_projects",
            "description": "View all projects",
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        }
      ]
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

## Material Requests

### POST `/v1/api/material-requests`

Create material request

items array required and non-empty. requestedBy = JWT user. Default priority MEDIUM.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_material_requests`.

**Request body** (`application/json`)

Required: `projectId`, `title`, `items`

```json
{
  "projectId": "clxproj001",
  "title": "Cement and sand",
  "description": "Week 12 materials",
  "priority": "HIGH",
  "items": [
    {
      "itemName": "OPC Cement",
      "quantity": 100,
      "unit": "Bags",
      "estimatedCost": 380,
      "remarks": null
    }
  ]
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Material request created successfully",
  "data": {
    "id": "clxmr001",
    "projectId": "clxproj001",
    "requestedBy": "clxuser001",
    "title": "Cement and sand",
    "description": "Week 12 materials",
    "status": "PENDING",
    "priority": "MEDIUM",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxmri001",
        "materialRequestId": "clxmr001",
        "itemName": "OPC Cement",
        "quantity": 100,
        "unit": "Bags",
        "estimatedCost": 380,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Missing required fields"
}
```

400:

```json
{
  "success": false,
  "message": "At least one item is required"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to create material request"
}
```

### GET `/v1/api/material-requests`

List material requests

Filters: projectId, status, priority. No pagination.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_material_requests`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | no | Filter by project row id |
| status | no | MaterialReqStatus |
| priority | no | Preiority |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material requests fetched successfully",
  "data": [
    {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to fetch material requests"
}
```

### GET `/v1/api/material-requests/{id}`

Get material request

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Material request id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material request fetched successfully",
  "data": {
    "id": "clxmr001",
    "projectId": "clxproj001",
    "requestedBy": "clxuser001",
    "title": "Cement and sand",
    "description": "Week 12 materials",
    "status": "PENDING",
    "priority": "MEDIUM",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxmri001",
        "materialRequestId": "clxmr001",
        "itemName": "OPC Cement",
        "quantity": 100,
        "unit": "Bags",
        "estimatedCost": 380,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Material request not found"
}
```

### GET `/v1/api/material-requests/project/{projectId}`

Material requests for a project

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material requests fetched successfully",
  "data": [
    {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

### PUT `/v1/api/material-requests/{id}`

Update material request header

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Material request id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "title": "Cement only",
  "priority": "HIGH",
  "status": "APPROVED"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material request updated successfully",
  "data": {
    "id": "clxmr001",
    "projectId": "clxproj001",
    "requestedBy": "clxuser001",
    "title": "Cement only",
    "description": "Week 12 materials",
    "status": "PENDING",
    "priority": "MEDIUM",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxmri001",
        "materialRequestId": "clxmr001",
        "itemName": "OPC Cement",
        "quantity": 100,
        "unit": "Bags",
        "estimatedCost": 380,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Material request not found"
}
```

### PATCH `/v1/api/material-requests/{id}/status`

Update material request status

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Material request id |

**Request body** (`application/json`)

Required: `status`

```json
{
  "status": "APPROVED"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material request status updated successfully",
  "data": {
    "id": "clxmr001",
    "projectId": "clxproj001",
    "requestedBy": "clxuser001",
    "title": "Cement and sand",
    "description": "Week 12 materials",
    "status": "APPROVED",
    "priority": "MEDIUM",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxmri001",
        "materialRequestId": "clxmr001",
        "itemName": "OPC Cement",
        "quantity": 100,
        "unit": "Bags",
        "estimatedCost": 380,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Status is required"
}
```

400:

```json
{
  "success": false,
  "message": "Invalid status"
}
```

- Valid statuses: PENDING, APPROVED, REJECTED, ORDERED, DELIVERED, CANCELLED.

### DELETE `/v1/api/material-requests/{id}`

Delete material request

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `delete_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Material request id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material request deleted successfully",
  "data": null
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Material request not found"
}
```

### POST `/v1/api/material-requests/{id}/items`

Add item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Material request id |

**Request body** (`application/json`)

Required: `itemName`, `quantity`, `unit`

```json
{
  "itemName": "River sand",
  "quantity": 20,
  "unit": "Tons",
  "estimatedCost": 2500,
  "remarks": null
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Item added successfully",
  "data": {
    "id": "clxmri001",
    "materialRequestId": "clxmr001",
    "itemName": "River sand",
    "quantity": 20,
    "unit": "Tons",
    "estimatedCost": 380,
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Item name, quantity, and unit are required"
}
```

404:

```json
{
  "success": false,
  "message": "Material request not found"
}
```

### PUT `/v1/api/material-requests/items/{itemId}`

Update item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| itemId | yes | Material request item id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "quantity": 120,
  "estimatedCost": 370
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "id": "clxmri001",
    "materialRequestId": "clxmr001",
    "itemName": "OPC Cement",
    "quantity": 120,
    "unit": "Bags",
    "estimatedCost": 380,
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Item not found"
}
```

### DELETE `/v1/api/material-requests/items/{itemId}`

Delete item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_material_requests`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| itemId | yes | Material request item id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": null
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Item not found"
}
```

## AI

### POST `/v1/api/ai`

Upload BOQ Excel, generate tasks via AI

Public POST. multipart field name is file plus projectId. Success uses 200 and does not return created tasks in data. Implementation is the same processing pipeline as authenticated BOQ upload.

**Auth:** Public (JWT unless).

**Request body** (`multipart/form-data`)

Required: `file`, `projectId`

```json
{
  "file": "(xlsx binary)",
  "projectId": "clxproj001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "BOQ uploaded and tasks created successfully"
}
```

**Error examples**

400:

```json
{
  "success": false,
  "message": "File and projectId are required"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to upload BOQ"
}
```

## BOQ

### POST `/v1/api/boq/upload`

Authenticated BOQ upload

authorize create_boqs is commented out in the route; only JWT is required. Success 200 with no data payload of tasks.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`multipart/form-data`)

Required: `file`, `projectId`

```json
{
  "file": "(xlsx binary)",
  "projectId": "clxproj001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "BOQ uploaded and tasks created successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "File and projectId are required"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to upload BOQ"
}
```

### GET `/v1/api/boq/download/{id}`

Signed BOQ download URL

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | BOQ id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Download URL generated successfully",
  "data": {
    "downloadUrl": "https://signed.example.com/boq.xlsx?X-Amz-Signature=dummy",
    "fileName": "sunrise-boq.xlsx",
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "BOQ ID is required"
}
```

404:

```json
{
  "success": false,
  "message": "BOQ not found"
}
```

### GET `/v1/api/boq/project/{projectId}`

List BOQs for a project

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "BOQs fetched successfully",
  "data": [
    {
      "id": "clxboq001",
      "projectId": "clxproj001",
      "fileName": "sunrise-boq.xlsx",
      "fileUrl": "https://bucket.example.com/boq/file.xlsx",
      "uploadedById": "clxuser001",
      "status": "PROCESSED",
      "tasksGenerated": 8,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/boq/project/{projectId}/file`

Latest BOQ file for a project

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "BOQ file retrieved successfully",
  "data": {
    "id": "clxboq001",
    "fileName": "sunrise-boq.xlsx",
    "status": "PROCESSED",
    "tasksGenerated": 8,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "downloadUrl": "https://signed.example.com/boq.xlsx?X-Amz-Signature=dummy",
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

404:

```json
{
  "success": false,
  "message": "No BOQ file found for this project"
}
```

### GET `/v1/api/boq/{id}`

Get BOQ by id

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | BOQ id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "BOQ fetched successfully",
  "data": {
    "id": "clxboq001",
    "projectId": "clxproj001",
    "fileName": "sunrise-boq.xlsx",
    "fileUrl": "https://bucket.example.com/boq/file.xlsx",
    "uploadedById": "clxuser001",
    "status": "PROCESSED",
    "tasksGenerated": 8,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "BOQ not found"
}
```

## Files

### POST `/v1/api/files/upload`

Upload project files

multipart files (max 10) + projectId. 10MB per file.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`multipart/form-data`)

Required: `files`, `projectId`

```json
{
  "files": "(binary, max 10)",
  "projectId": "clxproj001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "1 file(s) uploaded successfully",
  "data": [
    {
      "id": "clxfile001",
      "projectId": "clxproj001",
      "fileName": "drawing.pdf",
      "fileUrl": "https://bucket.example.com/project_docs/uuid_drawing.pdf",
      "fileSize": 102400,
      "mimeType": "application/pdf",
      "uploadedById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "At least one file is required"
}
```

400:

```json
{
  "success": false,
  "message": "Project ID is required"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

### GET `/v1/api/files/project/{projectId}`

List project files

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Files fetched successfully",
  "data": [
    {
      "id": "clxfile001",
      "projectId": "clxproj001",
      "fileName": "drawing.pdf",
      "fileUrl": "https://bucket.example.com/project_docs/uuid_drawing.pdf",
      "fileSize": 102400,
      "mimeType": "application/pdf",
      "uploadedById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

### GET `/v1/api/files/download/{id}`

Signed download URL

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | File id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Download URL generated successfully",
  "data": {
    "downloadUrl": "https://signed.example.com/drawing.pdf?X-Amz-Signature=dummy",
    "fileName": "drawing.pdf"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "File not found"
}
```

### GET `/v1/api/files/{id}`

Get file with download URL

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | File id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "File fetched successfully",
  "data": {
    "id": "clxfile001",
    "projectId": "clxproj001",
    "fileName": "drawing.pdf",
    "fileUrl": "https://bucket.example.com/project_docs/uuid_drawing.pdf",
    "fileSize": 102400,
    "mimeType": "application/pdf",
    "uploadedById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower"
    },
    "downloadUrl": "https://signed.example.com/drawing.pdf?X-Amz-Signature=dummy"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "File not found"
}
```

### DELETE `/v1/api/files/{id}`

Delete one file

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | File id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "File not found"
}
```

### DELETE `/v1/api/files`

Delete many files

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `fileIds`

```json
{
  "fileIds": [
    "clxfile001"
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "1 file(s) deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "File IDs array is required"
}
```

404:

```json
{
  "success": false,
  "message": "No files found"
}
```

## Purchase Orders

### POST `/v1/api/purchase-orders`

Create purchase order

Requires vendorId or vendorName. vendorId must be ACTIVE+APPROVED. Status created as APPROVED. Flips material request to ORDERED. PO number PO-YYMM-####.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_purchase_orders`.

**Request body** (`application/json`)

Required: `materialRequestId`

```json
{
  "materialRequestId": "clxmr001",
  "vendorId": "clxvendor001",
  "expectedDelivery": "2026-11-20T00:00:00.000Z"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Purchase order created successfully",
  "data": {
    "id": "clxpo001",
    "poNumber": "PO-2611-0001",
    "materialRequestId": "clxmr001",
    "vendorId": "clxvendor001",
    "vendorName": null,
    "vendorContact": null,
    "vendorEmail": null,
    "vendorAddress": null,
    "status": "APPROVED",
    "totalAmount": 38000,
    "notes": null,
    "expectedDelivery": "2026-11-20T00:00:00.000Z",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxpoi001",
        "purchaseOrderId": "clxpo001",
        "itemName": "OPC Cement",
        "description": "Week 12 materials",
        "quantity": 100,
        "unit": "Bags",
        "unitPrice": 380,
        "totalPrice": 38000,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "vendor": {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "contactPerson": "Kiran Patel",
      "phone": "+910000000300",
      "email": "sales@metrosteels.example.com",
      "address": "MIDC",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "411013",
      "gstNumber": "27BBBBB0000B1Z5",
      "panNumber": "BBBBB0000B",
      "status": "ACTIVE",
      "approvalStatus": "APPROVED",
      "rating": 4.5,
      "notes": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    },
    "materialRequest": {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821",
        "location": "Pune"
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Material request ID is required"
}
```

400:

```json
{
  "success": false,
  "message": "Either vendorId or vendorName (with vendor details) is required"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

400:

```json
{
  "success": false,
  "message": "Vendor must be ACTIVE and APPROVED to be used on a purchase order"
}
```

404:

```json
{
  "success": false,
  "message": "Material request not found"
}
```

### GET `/v1/api/purchase-orders`

List purchase orders

Filters status, vendorId, vendorName. No pagination. JWT only, no permission middleware.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| status | no | PurchaseOrderStatus |
| vendorId | no |  |
| vendorName | no |  |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase orders fetched successfully",
  "data": [
    {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/purchase-orders/material-request/{materialRequestId}`

POs for a material request

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| materialRequestId | yes | Material request id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase orders fetched successfully",
  "data": [
    {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/purchase-orders/{id}`

Get purchase order

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | PO id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase order fetched successfully",
  "data": {
    "id": "clxpo001",
    "poNumber": "PO-2611-0001",
    "materialRequestId": "clxmr001",
    "vendorId": "clxvendor001",
    "vendorName": null,
    "vendorContact": null,
    "vendorEmail": null,
    "vendorAddress": null,
    "status": "APPROVED",
    "totalAmount": 38000,
    "notes": null,
    "expectedDelivery": "2026-11-20T00:00:00.000Z",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxpoi001",
        "purchaseOrderId": "clxpo001",
        "itemName": "OPC Cement",
        "description": "Week 12 materials",
        "quantity": 100,
        "unit": "Bags",
        "unitPrice": 380,
        "totalPrice": 38000,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "vendor": {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "contactPerson": "Kiran Patel",
      "phone": "+910000000300",
      "email": "sales@metrosteels.example.com",
      "address": "MIDC",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "411013",
      "gstNumber": "27BBBBB0000B1Z5",
      "panNumber": "BBBBB0000B",
      "status": "ACTIVE",
      "approvalStatus": "APPROVED",
      "rating": 4.5,
      "notes": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    },
    "materialRequest": {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821",
        "location": "Pune"
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

### PUT `/v1/api/purchase-orders/{id}`

Update purchase order header

Only while status is APPROVED.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | PO id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "notes": "Deliver to gate 2",
  "vendorId": "clxvendor001"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase order updated successfully",
  "data": {
    "id": "clxpo001",
    "poNumber": "PO-2611-0001",
    "materialRequestId": "clxmr001",
    "vendorId": "clxvendor001",
    "vendorName": null,
    "vendorContact": null,
    "vendorEmail": null,
    "vendorAddress": null,
    "status": "APPROVED",
    "totalAmount": 38000,
    "notes": null,
    "expectedDelivery": "2026-11-20T00:00:00.000Z",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxpoi001",
        "purchaseOrderId": "clxpo001",
        "itemName": "OPC Cement",
        "description": "Week 12 materials",
        "quantity": 100,
        "unit": "Bags",
        "unitPrice": 380,
        "totalPrice": 38000,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "vendor": {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "contactPerson": "Kiran Patel",
      "phone": "+910000000300",
      "email": "sales@metrosteels.example.com",
      "address": "MIDC",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "411013",
      "gstNumber": "27BBBBB0000B1Z5",
      "panNumber": "BBBBB0000B",
      "status": "ACTIVE",
      "approvalStatus": "APPROVED",
      "rating": 4.5,
      "notes": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    },
    "materialRequest": {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821",
        "location": "Pune"
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

400:

```json
{
  "success": false,
  "message": "Purchase order can only be edited while it is APPROVED"
}
```

### PATCH `/v1/api/purchase-orders/{id}/status`

Update PO status

Valid: APPROVED, SENT, PARTIALLY_RECEIVED, RECEIVED, CANCELLED. RECEIVED sets parent material request to DELIVERED.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | PO id |

**Request body** (`application/json`)

Required: `status`

```json
{
  "status": "SENT"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase order status updated successfully",
  "data": {
    "id": "clxpo001",
    "poNumber": "PO-2611-0001",
    "materialRequestId": "clxmr001",
    "vendorId": "clxvendor001",
    "vendorName": null,
    "vendorContact": null,
    "vendorEmail": null,
    "vendorAddress": null,
    "status": "SENT",
    "totalAmount": 38000,
    "notes": null,
    "expectedDelivery": "2026-11-20T00:00:00.000Z",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxpoi001",
        "purchaseOrderId": "clxpo001",
        "itemName": "OPC Cement",
        "description": "Week 12 materials",
        "quantity": 100,
        "unit": "Bags",
        "unitPrice": 380,
        "totalPrice": 38000,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      }
    ],
    "materialRequest": {
      "id": "clxmr001",
      "projectId": "clxproj001",
      "requestedBy": "clxuser001",
      "title": "Cement and sand",
      "description": "Week 12 materials",
      "status": "PENDING",
      "priority": "MEDIUM",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxmri001",
          "materialRequestId": "clxmr001",
          "itemName": "OPC Cement",
          "quantity": 100,
          "unit": "Bags",
          "estimatedCost": 380,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821"
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Status is required"
}
```

400:

```json
{
  "success": false,
  "message": "Invalid status"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

### DELETE `/v1/api/purchase-orders/{id}`

Delete PO

Only if status is APPROVED (not sent yet).

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `delete_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | PO id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Purchase order deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

400:

```json
{
  "success": false,
  "message": "Only purchase orders that have not been sent yet can be deleted"
}
```

### POST `/v1/api/purchase-orders/{id}/items`

Add PO item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | PO id |

**Request body** (`application/json`)

Required: `itemName`, `quantity`, `unit`, `unitPrice`

```json
{
  "itemName": "Binding wire",
  "quantity": 50,
  "unit": "Kg",
  "unitPrice": 80,
  "description": null
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Item added successfully",
  "data": {
    "id": "clxpoi001",
    "purchaseOrderId": "clxpo001",
    "itemName": "Binding wire",
    "description": "Week 12 materials",
    "quantity": 50,
    "unit": "Kg",
    "unitPrice": 80,
    "totalPrice": 4000,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Item name, quantity, unit, and unit price are required"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

400:

```json
{
  "success": false,
  "message": "Items can only be added while the purchase order is APPROVED"
}
```

### PUT `/v1/api/purchase-orders/items/{itemId}`

Update PO item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| itemId | yes | PO item id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "quantity": 110,
  "unitPrice": 370
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Item updated successfully",
  "data": {
    "id": "clxpoi001",
    "purchaseOrderId": "clxpo001",
    "itemName": "OPC Cement",
    "description": "Week 12 materials",
    "quantity": 110,
    "unit": "Bags",
    "unitPrice": 370,
    "totalPrice": 40700,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Item not found"
}
```

400:

```json
{
  "success": false,
  "message": "Items can only be updated while the purchase order is APPROVED"
}
```

### DELETE `/v1/api/purchase-orders/items/{itemId}`

Delete PO item

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_purchase_orders`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| itemId | yes | PO item id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Item deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Item not found"
}
```

400:

```json
{
  "success": false,
  "message": "Items can only be removed while the purchase order is APPROVED"
}
```

## GRN

### POST `/v1/api/grn`

Create goods receipt note

PO must be SENT, APPROVED, or PARTIALLY_RECEIVED. Records stock IN for receivedQuantity (not damaged). Recomputes PO status.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_grn`.

**Request body** (`application/json`)

Required: `purchaseOrderId`, `receivedBy`, `items`

```json
{
  "purchaseOrderId": "clxpo001",
  "receivedBy": "Warehouse clerk",
  "receivedDate": "2026-11-13T10:00:00.000Z",
  "remarks": null,
  "items": [
    {
      "purchaseOrderItemId": "clxpoi001",
      "receivedQuantity": 90,
      "damagedQuantity": 2,
      "remarks": null
    }
  ]
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "GRN created successfully",
  "data": {
    "id": "clxgrn001",
    "grnNumber": "GRN-2611-0001",
    "purchaseOrderId": "clxpo001",
    "receivedDate": "2026-11-13T10:00:00.000Z",
    "receivedBy": "Warehouse clerk",
    "status": "PENDING",
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxgrni001",
        "grnId": "clxgrn001",
        "purchaseOrderItemId": "clxpoi001",
        "orderedQuantity": 100,
        "receivedQuantity": 90,
        "damagedQuantity": 2,
        "pendingQuantity": 10,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "purchaseOrderItem": {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      }
    ],
    "purchaseOrder": {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Purchase order ID and received by are required"
}
```

400:

```json
{
  "success": false,
  "message": "At least one item is required"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

400:

```json
{
  "success": false,
  "message": "Purchase order must be SENT, APPROVED, or PARTIALLY_RECEIVED to create a GRN"
}
```

### GET `/v1/api/grn`

List GRNs

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| status | no |  |
| purchaseOrderId | no |  |
| projectId | no | Filters via PO → material request → project |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRNs fetched successfully",
  "data": [
    {
      "id": "clxgrn001",
      "grnNumber": "GRN-2611-0001",
      "purchaseOrderId": "clxpo001",
      "receivedDate": "2026-11-13T10:00:00.000Z",
      "receivedBy": "Warehouse clerk",
      "status": "PENDING",
      "remarks": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxgrni001",
          "grnId": "clxgrn001",
          "purchaseOrderItemId": "clxpoi001",
          "orderedQuantity": 100,
          "receivedQuantity": 90,
          "damagedQuantity": 2,
          "pendingQuantity": 10,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "purchaseOrderItem": {
            "id": "clxpoi001",
            "purchaseOrderId": "clxpo001",
            "itemName": "OPC Cement",
            "description": "Week 12 materials",
            "quantity": 100,
            "unit": "Bags",
            "unitPrice": 380,
            "totalPrice": 38000,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        }
      ],
      "purchaseOrder": {
        "id": "clxpo001",
        "poNumber": "PO-2611-0001",
        "materialRequestId": "clxmr001",
        "vendorId": "clxvendor001",
        "vendorName": null,
        "vendorContact": null,
        "vendorEmail": null,
        "vendorAddress": null,
        "status": "APPROVED",
        "totalAmount": 38000,
        "notes": null,
        "expectedDelivery": "2026-11-20T00:00:00.000Z",
        "createdById": "clxuser001",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxpoi001",
            "purchaseOrderId": "clxpo001",
            "itemName": "OPC Cement",
            "description": "Week 12 materials",
            "quantity": 100,
            "unit": "Bags",
            "unitPrice": 380,
            "totalPrice": 38000,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "vendor": {
          "id": "clxvendor001",
          "name": "Metro Steels",
          "contactPerson": "Kiran Patel",
          "phone": "+910000000300",
          "email": "sales@metrosteels.example.com",
          "address": "MIDC",
          "city": "Pune",
          "state": "Maharashtra",
          "country": "India",
          "zipCode": "411013",
          "gstNumber": "27BBBBB0000B1Z5",
          "panNumber": "BBBBB0000B",
          "status": "ACTIVE",
          "approvalStatus": "APPROVED",
          "rating": 4.5,
          "notes": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        },
        "materialRequest": {
          "id": "clxmr001",
          "projectId": "clxproj001",
          "requestedBy": "clxuser001",
          "title": "Cement and sand",
          "description": "Week 12 materials",
          "status": "PENDING",
          "priority": "MEDIUM",
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "items": [
            {
              "id": "clxmri001",
              "materialRequestId": "clxmr001",
              "itemName": "OPC Cement",
              "quantity": 100,
              "unit": "Bags",
              "estimatedCost": 380,
              "remarks": null,
              "createdAt": "2026-11-13T10:00:00.000Z",
              "updatedAt": "2026-11-13T10:00:00.000Z"
            }
          ],
          "project": {
            "id": "clxproj001",
            "name": "Sunrise Tower",
            "projectId": "PROJ-SITE-4821",
            "location": "Pune"
          }
        }
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/grn/purchase-order/{purchaseOrderId}`

GRNs for a PO

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| purchaseOrderId | yes | PO id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRNs fetched successfully",
  "data": [
    {
      "id": "clxgrn001",
      "grnNumber": "GRN-2611-0001",
      "purchaseOrderId": "clxpo001",
      "receivedDate": "2026-11-13T10:00:00.000Z",
      "receivedBy": "Warehouse clerk",
      "status": "PENDING",
      "remarks": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxgrni001",
          "grnId": "clxgrn001",
          "purchaseOrderItemId": "clxpoi001",
          "orderedQuantity": 100,
          "receivedQuantity": 90,
          "damagedQuantity": 2,
          "pendingQuantity": 10,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "purchaseOrderItem": {
            "id": "clxpoi001",
            "purchaseOrderId": "clxpo001",
            "itemName": "OPC Cement",
            "description": "Week 12 materials",
            "quantity": 100,
            "unit": "Bags",
            "unitPrice": 380,
            "totalPrice": 38000,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        }
      ]
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/grn/project/{projectId}`

GRNs for a project

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRNs fetched successfully",
  "data": [
    {
      "id": "clxgrn001",
      "grnNumber": "GRN-2611-0001",
      "purchaseOrderId": "clxpo001",
      "receivedDate": "2026-11-13T10:00:00.000Z",
      "receivedBy": "Warehouse clerk",
      "status": "PENDING",
      "remarks": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxgrni001",
          "grnId": "clxgrn001",
          "purchaseOrderItemId": "clxpoi001",
          "orderedQuantity": 100,
          "receivedQuantity": 90,
          "damagedQuantity": 2,
          "pendingQuantity": 10,
          "remarks": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "purchaseOrderItem": {
            "id": "clxpoi001",
            "purchaseOrderId": "clxpo001",
            "itemName": "OPC Cement",
            "description": "Week 12 materials",
            "quantity": 100,
            "unit": "Bags",
            "unitPrice": 380,
            "totalPrice": 38000,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        }
      ],
      "purchaseOrder": {
        "id": "clxpo001",
        "poNumber": "PO-2611-0001",
        "materialRequestId": "clxmr001",
        "vendorId": "clxvendor001",
        "vendorName": null,
        "vendorContact": null,
        "vendorEmail": null,
        "vendorAddress": null,
        "status": "APPROVED",
        "totalAmount": 38000,
        "notes": null,
        "expectedDelivery": "2026-11-20T00:00:00.000Z",
        "createdById": "clxuser001",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxpoi001",
            "purchaseOrderId": "clxpo001",
            "itemName": "OPC Cement",
            "description": "Week 12 materials",
            "quantity": 100,
            "unit": "Bags",
            "unitPrice": 380,
            "totalPrice": 38000,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "vendor": {
          "id": "clxvendor001",
          "name": "Metro Steels",
          "contactPerson": "Kiran Patel",
          "phone": "+910000000300",
          "email": "sales@metrosteels.example.com",
          "address": "MIDC",
          "city": "Pune",
          "state": "Maharashtra",
          "country": "India",
          "zipCode": "411013",
          "gstNumber": "27BBBBB0000B1Z5",
          "panNumber": "BBBBB0000B",
          "status": "ACTIVE",
          "approvalStatus": "APPROVED",
          "rating": 4.5,
          "notes": null,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        },
        "materialRequest": {
          "id": "clxmr001",
          "projectId": "clxproj001",
          "requestedBy": "clxuser001",
          "title": "Cement and sand",
          "description": "Week 12 materials",
          "status": "PENDING",
          "priority": "MEDIUM",
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "items": [
            {
              "id": "clxmri001",
              "materialRequestId": "clxmr001",
              "itemName": "OPC Cement",
              "quantity": 100,
              "unit": "Bags",
              "estimatedCost": 380,
              "remarks": null,
              "createdAt": "2026-11-13T10:00:00.000Z",
              "updatedAt": "2026-11-13T10:00:00.000Z"
            }
          ],
          "project": {
            "id": "clxproj001",
            "name": "Sunrise Tower",
            "projectId": "PROJ-SITE-4821",
            "location": "Pune"
          }
        }
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/grn/summary/purchase-order/{purchaseOrderId}`

Aggregated receipt summary per PO line

Excludes REJECTED GRNs.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| purchaseOrderId | yes | PO id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRN summary fetched successfully",
  "data": {
    "purchaseOrder": {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "vendorName": null,
      "status": "PARTIALLY_RECEIVED",
      "totalAmount": 38000
    },
    "summary": [
      {
        "itemId": "clxpoi001",
        "itemName": "OPC Cement",
        "description": "Week 12 materials",
        "unit": "Bags",
        "orderedQuantity": 100,
        "receivedQuantity": 90,
        "damagedQuantity": 2,
        "pendingQuantity": 10,
        "unitPrice": 380,
        "totalPrice": 38000
      }
    ],
    "totalGRNs": 1
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Purchase order not found"
}
```

### GET `/v1/api/grn/{id}`

Get GRN

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | GRN id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRN fetched successfully",
  "data": {
    "id": "clxgrn001",
    "grnNumber": "GRN-2611-0001",
    "purchaseOrderId": "clxpo001",
    "receivedDate": "2026-11-13T10:00:00.000Z",
    "receivedBy": "Warehouse clerk",
    "status": "PENDING",
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxgrni001",
        "grnId": "clxgrn001",
        "purchaseOrderItemId": "clxpoi001",
        "orderedQuantity": 100,
        "receivedQuantity": 90,
        "damagedQuantity": 2,
        "pendingQuantity": 10,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "purchaseOrderItem": {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      }
    ],
    "purchaseOrder": {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "GRN not found"
}
```

### PUT `/v1/api/grn/{id}`

Update GRN

Only while PENDING. Replacing items reverses and re-records stock.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_grn`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | GRN id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "receivedBy": "Warehouse clerk",
  "remarks": "Updated",
  "items": [
    {
      "purchaseOrderItemId": "clxpoi001",
      "receivedQuantity": 80,
      "damagedQuantity": 0
    }
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRN updated successfully",
  "data": {
    "id": "clxgrn001",
    "grnNumber": "GRN-2611-0001",
    "purchaseOrderId": "clxpo001",
    "receivedDate": "2026-11-13T10:00:00.000Z",
    "receivedBy": "Warehouse clerk",
    "status": "PENDING",
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxgrni001",
        "grnId": "clxgrn001",
        "purchaseOrderItemId": "clxpoi001",
        "orderedQuantity": 100,
        "receivedQuantity": 90,
        "damagedQuantity": 2,
        "pendingQuantity": 10,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "purchaseOrderItem": {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      }
    ],
    "purchaseOrder": {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "GRN not found"
}
```

400:

```json
{
  "success": false,
  "message": "Can only update a GRN while it is PENDING"
}
```

### PATCH `/v1/api/grn/{id}/status`

Update GRN status

PENDING, COMPLETED, PARTIALLY_RECEIVED, REJECTED. REJECTED reverses stock movements.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_grn`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | GRN id |

**Request body** (`application/json`)

Required: `status`

```json
{
  "status": "COMPLETED"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRN status updated successfully",
  "data": {
    "id": "clxgrn001",
    "grnNumber": "GRN-2611-0001",
    "purchaseOrderId": "clxpo001",
    "receivedDate": "2026-11-13T10:00:00.000Z",
    "receivedBy": "Warehouse clerk",
    "status": "COMPLETED",
    "remarks": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "items": [
      {
        "id": "clxgrni001",
        "grnId": "clxgrn001",
        "purchaseOrderItemId": "clxpoi001",
        "orderedQuantity": 100,
        "receivedQuantity": 90,
        "damagedQuantity": 2,
        "pendingQuantity": 10,
        "remarks": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "purchaseOrderItem": {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      }
    ],
    "purchaseOrder": {
      "id": "clxpo001",
      "poNumber": "PO-2611-0001",
      "materialRequestId": "clxmr001",
      "vendorId": "clxvendor001",
      "vendorName": null,
      "vendorContact": null,
      "vendorEmail": null,
      "vendorAddress": null,
      "status": "APPROVED",
      "totalAmount": 38000,
      "notes": null,
      "expectedDelivery": "2026-11-20T00:00:00.000Z",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "items": [
        {
          "id": "clxpoi001",
          "purchaseOrderId": "clxpo001",
          "itemName": "OPC Cement",
          "description": "Week 12 materials",
          "quantity": 100,
          "unit": "Bags",
          "unitPrice": 380,
          "totalPrice": 38000,
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z"
        }
      ],
      "vendor": {
        "id": "clxvendor001",
        "name": "Metro Steels",
        "contactPerson": "Kiran Patel",
        "phone": "+910000000300",
        "email": "sales@metrosteels.example.com",
        "address": "MIDC",
        "city": "Pune",
        "state": "Maharashtra",
        "country": "India",
        "zipCode": "411013",
        "gstNumber": "27BBBBB0000B1Z5",
        "panNumber": "BBBBB0000B",
        "status": "ACTIVE",
        "approvalStatus": "APPROVED",
        "rating": 4.5,
        "notes": null,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z"
      },
      "materialRequest": {
        "id": "clxmr001",
        "projectId": "clxproj001",
        "requestedBy": "clxuser001",
        "title": "Cement and sand",
        "description": "Week 12 materials",
        "status": "PENDING",
        "priority": "MEDIUM",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "items": [
          {
            "id": "clxmri001",
            "materialRequestId": "clxmr001",
            "itemName": "OPC Cement",
            "quantity": 100,
            "unit": "Bags",
            "estimatedCost": 380,
            "remarks": null,
            "createdAt": "2026-11-13T10:00:00.000Z",
            "updatedAt": "2026-11-13T10:00:00.000Z"
          }
        ],
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower",
          "projectId": "PROJ-SITE-4821",
          "location": "Pune"
        }
      }
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Status is required"
}
```

400:

```json
{
  "success": false,
  "message": "Invalid status"
}
```

404:

```json
{
  "success": false,
  "message": "GRN not found"
}
```

### DELETE `/v1/api/grn/{id}`

Delete GRN

Only PENDING or REJECTED. Reverses stock and recomputes PO.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `delete_grn`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | GRN id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "GRN deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "GRN not found"
}
```

400:

```json
{
  "success": false,
  "message": "Can only delete a GRN while it is PENDING or REJECTED"
}
```

## Vendors

### GET `/v1/api/vendors/active`

Active and approved vendors for dropdowns

select id,name,contactPerson,phone,email only.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Active vendors fetched successfully",
  "data": [
    {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "contactPerson": "Kiran Patel",
      "phone": "+910000000300",
      "email": "sales@metrosteels.example.com"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### POST `/v1/api/vendors`

Create vendor

status ACTIVE, approvalStatus default PENDING from Prisma. Name unique case-insensitive in app code.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "Metro Steels",
  "contactPerson": "Kiran Patel",
  "phone": "+910000000300",
  "email": "sales@metrosteels.example.com"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Vendor created successfully",
  "data": {
    "id": "clxvendor001",
    "name": "Metro Steels",
    "contactPerson": "Kiran Patel",
    "phone": "+910000000300",
    "email": "sales@metrosteels.example.com",
    "address": "MIDC",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411013",
    "gstNumber": "27BBBBB0000B1Z5",
    "panNumber": "BBBBB0000B",
    "status": "ACTIVE",
    "approvalStatus": "PENDING",
    "rating": null,
    "notes": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Vendor name is required"
}
```

400:

```json
{
  "success": false,
  "message": "Vendor with this name already exists"
}
```

### GET `/v1/api/vendors`

List vendors

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| status | no | VendorStatus |
| search | no | Matches name, email, phone, contactPerson |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendors fetched successfully",
  "data": [
    {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "contactPerson": "Kiran Patel",
      "phone": "+910000000300",
      "email": "sales@metrosteels.example.com",
      "address": "MIDC",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "411013",
      "gstNumber": "27BBBBB0000B1Z5",
      "panNumber": "BBBBB0000B",
      "status": "ACTIVE",
      "approvalStatus": "APPROVED",
      "rating": 4.5,
      "notes": null,
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "_count": {
        "purchaseOrders": 3
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### GET `/v1/api/vendors/{id}`

Get vendor with purchase orders

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor fetched successfully",
  "data": {
    "id": "clxvendor001",
    "name": "Metro Steels",
    "contactPerson": "Kiran Patel",
    "phone": "+910000000300",
    "email": "sales@metrosteels.example.com",
    "address": "MIDC",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411013",
    "gstNumber": "27BBBBB0000B1Z5",
    "panNumber": "BBBBB0000B",
    "status": "ACTIVE",
    "approvalStatus": "APPROVED",
    "rating": 4.5,
    "notes": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "purchaseOrders": [
      {
        "id": "clxpo001",
        "poNumber": "PO-2611-0001",
        "status": "APPROVED",
        "totalAmount": 38000,
        "createdAt": "2026-11-13T10:00:00.000Z",
        "materialRequest": {
          "project": {
            "id": "clxproj001",
            "name": "Sunrise Tower",
            "projectId": "PROJ-SITE-4821"
          }
        }
      }
    ],
    "_count": {
      "purchaseOrders": 1
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

### GET `/v1/api/vendors/{id}/stats`

Vendor performance stats

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor statistics fetched successfully",
  "data": {
    "vendor": {
      "id": "clxvendor001",
      "name": "Metro Steels",
      "status": "ACTIVE",
      "rating": 4.5
    },
    "purchaseOrders": {
      "total": 1,
      "completed": 0,
      "partiallyReceived": 0,
      "pending": 1
    },
    "financial": {
      "totalAmount": 38000,
      "averageOrderValue": 38000
    },
    "performance": {
      "onTimeDeliveryPercentage": 0,
      "damageRate": 0,
      "totalItemsDelivered": 0,
      "totalDamagedItems": 0
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

### PUT `/v1/api/vendors/{id}`

Update vendor fields

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "phone": "+910000000301",
  "rating": 4.8
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor updated successfully",
  "data": {
    "id": "clxvendor001",
    "name": "Metro Steels",
    "contactPerson": "Kiran Patel",
    "phone": "+910000000300",
    "email": "sales@metrosteels.example.com",
    "address": "MIDC",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411013",
    "gstNumber": "27BBBBB0000B1Z5",
    "panNumber": "BBBBB0000B",
    "status": "ACTIVE",
    "approvalStatus": "APPROVED",
    "rating": 4.8,
    "notes": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "_count": {
      "purchaseOrders": 1
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

### PATCH `/v1/api/vendors/{id}/status`

Update vendor operational status

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Request body** (`application/json`)

Required: `status`

```json
{
  "status": "INACTIVE"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor status updated successfully",
  "data": {
    "id": "clxvendor001",
    "name": "Metro Steels",
    "contactPerson": "Kiran Patel",
    "phone": "+910000000300",
    "email": "sales@metrosteels.example.com",
    "address": "MIDC",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411013",
    "gstNumber": "27BBBBB0000B1Z5",
    "panNumber": "BBBBB0000B",
    "status": "INACTIVE",
    "approvalStatus": "APPROVED",
    "rating": 4.5,
    "notes": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "_count": {
      "purchaseOrders": 1
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

400:

```json
{
  "success": false,
  "message": "Status is required"
}
```

400:

```json
{
  "success": false,
  "message": "Invalid status"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

- Valid: ACTIVE, INACTIVE, BLOCKED.

### PATCH `/v1/api/vendors/{id}/approval-status`

Approve or reject vendor

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `manage_vendors`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Request body** (`application/json`)

Required: `approvalStatus`

```json
{
  "approvalStatus": "APPROVED"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor approval status updated successfully",
  "data": {
    "id": "clxvendor001",
    "name": "Metro Steels",
    "contactPerson": "Kiran Patel",
    "phone": "+910000000300",
    "email": "sales@metrosteels.example.com",
    "address": "MIDC",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411013",
    "gstNumber": "27BBBBB0000B1Z5",
    "panNumber": "BBBBB0000B",
    "status": "ACTIVE",
    "approvalStatus": "APPROVED",
    "rating": 4.5,
    "notes": null,
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Approval status is required"
}
```

400:

```json
{
  "success": false,
  "message": "Invalid approval status"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

### DELETE `/v1/api/vendors/{id}`

Delete vendor

Blocked if any purchase orders exist.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Vendor id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Vendor deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Vendor not found"
}
```

400:

```json
{
  "success": false,
  "message": "Cannot delete vendor with existing purchase orders. Set status to INACTIVE instead."
}
```

## Inventory

### GET `/v1/api/inventory/items`

List inventory catalogue

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_inventory`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Inventory items fetched successfully",
  "data": [
    {
      "id": "clxinv001",
      "name": "OPC Cement",
      "unit": "Bags",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to fetch inventory items"
}
```

### GET `/v1/api/inventory/stock/project/{projectId}`

Current stock per item for a project

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_inventory`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project stock fetched successfully",
  "data": {
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    },
    "stock": [
      {
        "inventoryItemId": "clxinv001",
        "name": "OPC Cement",
        "unit": "Bags",
        "currentStock": 80
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

### GET `/v1/api/inventory/stock/material/{inventoryItemId}`

Current stock for one item by project

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_inventory`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| inventoryItemId | yes | InventoryItem id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Material stock fetched successfully",
  "data": {
    "inventoryItem": {
      "id": "clxinv001",
      "name": "OPC Cement",
      "unit": "Bags"
    },
    "stock": [
      {
        "projectId": "clxproj001",
        "projectName": "Sunrise Tower",
        "currentStock": 80
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Inventory item not found"
}
```

### GET `/v1/api/inventory/movements`

Stock movement ledger

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_inventory`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | no |  |
| inventoryItemId | no |  |
| type | no |  |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Stock movements fetched successfully",
  "data": [
    {
      "id": "clxmove001",
      "projectId": "clxproj001",
      "inventoryItemId": "clxinv001",
      "type": "OUT",
      "quantity": 10,
      "referenceType": "MATERIAL_ISSUE",
      "referenceId": null,
      "unit": "Bags",
      "notes": "Issued to foundation",
      "createdById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "inventoryItem": {
        "id": "clxinv001",
        "name": "OPC Cement",
        "unit": "Bags"
      },
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821"
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

### POST `/v1/api/inventory/issue`

Issue stock OUT against a project

Rejects quantity > current stock. referenceType MATERIAL_ISSUE. Never transfers across projects.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `issue_inventory`.

**Request body** (`application/json`)

Required: `projectId`, `inventoryItemId`, `quantity`

```json
{
  "projectId": "clxproj001",
  "inventoryItemId": "clxinv001",
  "quantity": 10,
  "notes": "Issued to foundation"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Stock issued successfully",
  "data": {
    "id": "clxmove001",
    "projectId": "clxproj001",
    "inventoryItemId": "clxinv001",
    "type": "OUT",
    "quantity": 10,
    "referenceType": "MATERIAL_ISSUE",
    "referenceId": null,
    "unit": "Bags",
    "notes": "Issued to foundation",
    "createdById": "clxuser001",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "inventoryItem": {
      "id": "clxinv001",
      "name": "OPC Cement",
      "unit": "Bags"
    },
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821"
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "projectId and inventoryItemId are required"
}
```

400:

```json
{
  "success": false,
  "message": "quantity must be greater than 0"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

404:

```json
{
  "success": false,
  "message": "Inventory item not found"
}
```

400:

```json
{
  "success": false,
  "message": "Cannot issue more than available stock. Available: 5 Bags"
}
```

## Dashboard

### GET `/v1/api/dashboard/stats`

Overall dashboard stats

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Successful response (200)**

```json
{
  "success": true,
  "message": "Dashboard stats fetched successfully",
  "data": {
    "overview": {
      "projects": {
        "total": 4,
        "active": 2
      },
      "tasks": {
        "total": 20,
        "completed": 5,
        "overdue": 3
      },
      "teams": 2,
      "labours": 12,
      "users": 8,
      "vendors": 3
    },
    "procurement": {
      "pipeline": {
        "pendingApproval": 1,
        "awaitingPO": 1,
        "awaitingDispatch": 1,
        "awaitingDelivery": 1,
        "awaitingInspection": 1,
        "completedGRNs": 0
      },
      "totalPOAmount": 38000
    },
    "inventory": {
      "totalItems": 6
    },
    "recentProjects": [
      {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821",
        "status": "INPROGRESS",
        "location": "Pune",
        "startDate": "2026-01-01T00:00:00.000Z",
        "endDate": "2027-12-31T00:00:00.000Z",
        "manager": {
          "id": "clxuser001",
          "name": "Jane Manager"
        },
        "_count": {
          "tasks": 10,
          "materialRequests": 2
        }
      }
    ],
    "upcomingTasks": [
      {
        "id": "clxtask001",
        "name": "Foundation excavation",
        "status": "INPROGRESS",
        "priority": "HIGH",
        "dueDate": "2026-12-01T00:00:00.000Z",
        "project": {
          "id": "clxproj001",
          "name": "Sunrise Tower"
        },
        "assignedTo": [
          {
            "id": "clxlabour001",
            "name": "Ravi Kumar"
          }
        ],
        "isOverdue": false
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

500:

```json
{
  "success": false,
  "message": "Failed to fetch dashboard stats"
}
```

### GET `/v1/api/dashboard/project/{projectId}`

Project dashboard stats

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project dashboard stats fetched successfully",
  "data": {
    "project": {
      "id": "clxproj001",
      "name": "Sunrise Tower",
      "projectId": "PROJ-SITE-4821",
      "status": "INPROGRESS",
      "location": "Pune",
      "budget": "50000000",
      "startDate": "2026-01-01T00:00:00.000Z",
      "endDate": "2027-12-31T00:00:00.000Z",
      "manager": {
        "id": "clxuser001",
        "name": "Jane Manager",
        "email": "jane.manager@example.com"
      },
      "team": {
        "id": "clxteam001",
        "name": "Site A Crew",
        "_count": {
          "TeamPeoples": 4
        }
      }
    },
    "progress": {
      "timeProgress": 40,
      "taskCompletionRate": 20
    },
    "tasks": {
      "total": 10,
      "completed": 2,
      "overdue": 1,
      "byStatus": {
        "INPROGRESS": 5,
        "COMPLETED": 2,
        "NOTSTARTED": 3
      },
      "byPriority": {
        "HIGH": 4,
        "MEDIUM": 6
      }
    },
    "procurement": {
      "materialRequests": {
        "total": 2,
        "byStatus": {
          "PENDING": 1,
          "ORDERED": 1
        }
      },
      "purchaseOrders": {
        "total": 1,
        "totalAmount": 38000,
        "byStatus": {
          "APPROVED": 1
        }
      }
    },
    "inventory": {
      "totalItems": 3
    },
    "boqs": 1,
    "files": 4,
    "recentTasks": [
      {
        "id": "clxtask001",
        "name": "Foundation excavation",
        "status": "INPROGRESS",
        "priority": "HIGH",
        "dueDate": "2026-12-01T00:00:00.000Z",
        "assignedTo": [
          {
            "id": "clxlabour001",
            "name": "Ravi Kumar"
          }
        ]
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

### GET `/v1/api/dashboard/recent-activity`

Merged recent activity feed

Query limit default 20. Fetches that many of each entity type then merges, sorts by date desc, slices to limit. This is the only list endpoint with a limit parameter. Not cursor pagination.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| limit | no | Max activities after merge. Default 20. Parsed with parseInt. |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Recent activity fetched successfully",
  "data": [
    {
      "type": "TASK",
      "id": "clxtask001",
      "title": "Foundation excavation",
      "status": "INPROGRESS",
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower"
      },
      "date": "2026-11-13T10:00:00.000Z"
    },
    {
      "type": "MATERIAL_REQUEST",
      "id": "clxmr001",
      "title": "Cement and sand",
      "status": "PENDING",
      "project": {
        "id": "clxproj001",
        "name": "Sunrise Tower"
      },
      "date": "2026-11-13T10:00:00.000Z"
    },
    {
      "type": "PURCHASE_ORDER",
      "id": "clxpo001",
      "title": "PO-2611-0001",
      "status": "APPROVED",
      "vendor": "Metro Steels",
      "totalAmount": 38000,
      "date": "2026-11-13T10:00:00.000Z"
    },
    {
      "type": "GRN",
      "id": "clxgrn001",
      "title": "GRN-2611-0001",
      "status": "PENDING",
      "receivedBy": "Warehouse clerk",
      "date": "2026-11-13T10:00:00.000Z"
    },
    {
      "type": "INVENTORY",
      "id": "clxmove001",
      "title": "OPC Cement",
      "movementType": "OUT",
      "quantity": 10,
      "unit": "Bags",
      "reference": "MATERIAL_ISSUE:null",
      "date": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

## Attendance

### GET `/v1/api/attendance/project/{projectId}/workers`

Workers on a project

Union of team members and task-assigned labours. Optional date adds attendance object or null.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `mark_attendance`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| date | no | YYYY-MM-DD |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Project workers fetched successfully",
  "data": [
    {
      "id": "clxlabour001",
      "name": "Ravi Kumar",
      "phone": "+910000000010",
      "skills": [
        "masonry",
        "steel"
      ],
      "attendance": {
        "id": "clxatt001",
        "projectId": "clxproj001",
        "labourId": "clxlabour001",
        "date": "2026-11-13T00:00:00.000Z",
        "status": "PRESENT",
        "description": null,
        "markedById": "clxuser001",
        "createdAt": "2026-11-13T10:00:00.000Z",
        "updatedAt": "2026-11-13T10:00:00.000Z",
        "labour": {
          "id": "clxlabour001",
          "name": "Ravi Kumar",
          "phone": "+910000000010",
          "skills": [
            "masonry",
            "steel"
          ]
        }
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

400:

```json
{
  "success": false,
  "message": "date must be a valid date (YYYY-MM-DD)"
}
```

### POST `/v1/api/attendance/project/{projectId}`

Mark attendance (upsert)

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `mark_attendance`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Request body** (`application/json`)

Required: `date`, `records`

```json
{
  "date": "2026-11-13",
  "records": [
    {
      "labourId": "clxlabour001",
      "status": "PRESENT",
      "description": "On site 8am"
    }
  ]
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "data": [
    {
      "id": "clxatt001",
      "projectId": "clxproj001",
      "labourId": "clxlabour001",
      "date": "2026-11-13T00:00:00.000Z",
      "status": "PRESENT",
      "description": null,
      "markedById": "clxuser001",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "labour": {
        "id": "clxlabour001",
        "name": "Ravi Kumar",
        "phone": "+910000000010",
        "skills": [
          "masonry",
          "steel"
        ]
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Missing required fields: date and a non-empty records array"
}
```

400:

```json
{
  "success": false,
  "message": "Each record must include a labourId"
}
```

400:

```json
{
  "success": false,
  "message": "Each record status must be PRESENT or ABSENT"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

404:

```json
{
  "success": false,
  "message": "One or more labour ids are invalid"
}
```

### GET `/v1/api/attendance/project/{projectId}`

Get attendance grouped by date

Provide date OR startDate+endDate. Groups with present/absent counts.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_attendance`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| projectId | yes | Project row id |

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| date | no |  |
| startDate | no |  |
| endDate | no |  |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Attendance fetched successfully",
  "data": [
    {
      "date": "2026-11-13",
      "present": 1,
      "absent": 0,
      "records": [
        {
          "id": "clxatt001",
          "projectId": "clxproj001",
          "labourId": "clxlabour001",
          "date": "2026-11-13T00:00:00.000Z",
          "status": "PRESENT",
          "description": null,
          "markedById": "clxuser001",
          "createdAt": "2026-11-13T10:00:00.000Z",
          "updatedAt": "2026-11-13T10:00:00.000Z",
          "labour": {
            "id": "clxlabour001",
            "name": "Ravi Kumar",
            "phone": "+910000000010",
            "skills": [
              "masonry",
              "steel"
            ]
          }
        }
      ]
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Project not found"
}
```

400:

```json
{
  "success": false,
  "message": "Provide either date, or both startDate and endDate"
}
```

## Units

### POST `/v1/api/units`

Create unit

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_units`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "Bags"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Unit created successfully",
  "data": {
    "id": "clxunit001",
    "name": "Bags",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Unit name is required"
}
```

400:

```json
{
  "success": false,
  "message": "A unit with this name already exists"
}
```

### GET `/v1/api/units`

List units

JWT only. ?status=ACTIVE|INACTIVE|ALL, default ACTIVE. Sorted by name asc.

**Auth:** Requires `Authorization: Bearer <jwt>`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| status | no |  |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Units fetched successfully",
  "data": [
    {
      "id": "clxunit001",
      "name": "Bags",
      "status": "ACTIVE",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z"
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

### PUT `/v1/api/units/{id}`

Rename unit

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_units`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Unit id |

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "Bag"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Unit updated successfully",
  "data": {
    "id": "clxunit001",
    "name": "Bag",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Unit not found"
}
```

400:

```json
{
  "success": false,
  "message": "A unit with this name already exists"
}
```

### PATCH `/v1/api/units/{id}/status`

Set unit status

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_units`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Unit id |

**Request body** (`application/json`)

Required: `status`

```json
{
  "status": "INACTIVE"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Unit status updated successfully",
  "data": {
    "id": "clxunit001",
    "name": "Bags",
    "status": "INACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z"
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Status must be ACTIVE or INACTIVE"
}
```

404:

```json
{
  "success": false,
  "message": "Unit not found"
}
```

### DELETE `/v1/api/units/{id}`

Hard delete unit

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `delete_units`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Unit id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Unit deleted successfully"
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Unit not found"
}
```

## Clients

### POST `/v1/api/clients`

Create client

status forced ACTIVE. Name unique case-insensitive in application code.

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `create_clients`.

**Request body** (`application/json`)

Required: `name`

```json
{
  "name": "Sunrise Developers",
  "contactPerson": "Amit Shah",
  "phone": "+910000000200",
  "email": "amit@sunrise.example.com",
  "address": "12 MG Road",
  "city": "Pune",
  "state": "Maharashtra",
  "country": "India",
  "zipCode": "411001",
  "gstNumber": "27AAAAA0000A1Z5",
  "panNumber": "AAAAA0000A",
  "notes": "Preferred billing monthly"
}
```

**Successful response (201)**

```json
{
  "success": true,
  "message": "Client created successfully",
  "data": {
    "id": "clxclient001",
    "name": "Sunrise Developers",
    "contactPerson": "Amit Shah",
    "phone": "+910000000200",
    "email": "amit@sunrise.example.com",
    "address": "12 MG Road",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411001",
    "gstNumber": "27AAAAA0000A1Z5",
    "panNumber": "AAAAA0000A",
    "notes": "Preferred billing monthly",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "_count": {
      "projects": 1
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

400:

```json
{
  "success": false,
  "message": "Client name is required"
}
```

400:

```json
{
  "success": false,
  "message": "Client with this name already exists"
}
```

### GET `/v1/api/clients`

List clients

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_clients`.

**Query parameters**

| Name | Required | Description |
| --- | --- | --- |
| status | no | Uppercased and applied as Status |
| search | no | name, email, phone, contactPerson |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Clients fetched successfully",
  "data": [
    {
      "id": "clxclient001",
      "name": "Sunrise Developers",
      "contactPerson": "Amit Shah",
      "phone": "+910000000200",
      "email": "amit@sunrise.example.com",
      "address": "12 MG Road",
      "city": "Pune",
      "state": "Maharashtra",
      "country": "India",
      "zipCode": "411001",
      "gstNumber": "27AAAAA0000A1Z5",
      "panNumber": "AAAAA0000A",
      "notes": "Preferred billing monthly",
      "status": "ACTIVE",
      "createdAt": "2026-11-13T10:00:00.000Z",
      "updatedAt": "2026-11-13T10:00:00.000Z",
      "_count": {
        "projects": 1
      }
    }
  ]
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

### GET `/v1/api/clients/{id}`

Get client with projects

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `view_clients`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Client id |

**Successful response (200)**

```json
{
  "success": true,
  "message": "Client fetched successfully",
  "data": {
    "id": "clxclient001",
    "name": "Sunrise Developers",
    "contactPerson": "Amit Shah",
    "phone": "+910000000200",
    "email": "amit@sunrise.example.com",
    "address": "12 MG Road",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411001",
    "gstNumber": "27AAAAA0000A1Z5",
    "panNumber": "AAAAA0000A",
    "notes": "Preferred billing monthly",
    "status": "ACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "_count": {
      "projects": 1
    },
    "projects": [
      {
        "id": "clxproj001",
        "name": "Sunrise Tower",
        "projectId": "PROJ-SITE-4821",
        "status": "INPROGRESS",
        "location": "Pune"
      }
    ]
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Client not found"
}
```

### PUT `/v1/api/clients/{id}`

Update client

**Auth:** Requires `Authorization: Bearer <jwt>`. Requires permission `update_clients`.

**Path parameters**

| Name | Required | Description |
| --- | --- | --- |
| id | yes | Client id |

**Request body** (`application/json`)

Required: none (all fields optional / forwarded as provided)

```json
{
  "phone": "+910000000201",
  "status": "INACTIVE"
}
```

**Successful response (200)**

```json
{
  "success": true,
  "message": "Client updated successfully",
  "data": {
    "id": "clxclient001",
    "name": "Sunrise Developers",
    "contactPerson": "Amit Shah",
    "phone": "+910000000200",
    "email": "amit@sunrise.example.com",
    "address": "12 MG Road",
    "city": "Pune",
    "state": "Maharashtra",
    "country": "India",
    "zipCode": "411001",
    "gstNumber": "27AAAAA0000A1Z5",
    "panNumber": "AAAAA0000A",
    "notes": "Preferred billing monthly",
    "status": "INACTIVE",
    "createdAt": "2026-11-13T10:00:00.000Z",
    "updatedAt": "2026-11-13T10:00:00.000Z",
    "_count": {
      "projects": 1
    }
  }
}
```

**Error examples**

401 JWT:

```json
{
  "message": "Unauthorized User"
}
```

403 permission:

```json
{
  "message": "Insufficient Permissions"
}
```

404:

```json
{
  "success": false,
  "message": "Client not found"
}
```

400:

```json
{
  "success": false,
  "message": "Client with this name already exists"
}
```

400:

```json
{
  "success": false,
  "message": "Status must be ACTIVE or INACTIVE"
}
```

