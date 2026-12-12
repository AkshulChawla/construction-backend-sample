-- CreateTable
CREATE TABLE "Clients" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contactPerson" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "address" TEXT,
    "city" TEXT,
    "state" TEXT,
    "country" TEXT,
    "zipCode" TEXT,
    "gstNumber" TEXT,
    "panNumber" TEXT,
    "notes" TEXT,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Clients_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "Projects" ADD COLUMN "clientId" TEXT;

-- AddForeignKey
ALTER TABLE "Projects" ADD CONSTRAINT "Projects_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Clients"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Seed client permissions
INSERT INTO "Permission" ("id", "name", "description", "createdAt", "updatedAt")
VALUES
    ('perm_create_clients', 'create_clients', 'Create project clients', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('perm_view_clients', 'view_clients', 'View project clients', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('perm_update_clients', 'update_clients', 'Update project clients', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("name") DO NOTHING;

-- Attach client permissions to admin if that role already exists
INSERT INTO "RolePermission" ("id", "roleId", "permissionId")
SELECT 'rp_create_clients', r.id, p.id
FROM "Role" r
JOIN "Permission" p ON p.name = 'create_clients'
WHERE r.name = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM "RolePermission" rp
    WHERE rp."roleId" = r.id AND rp."permissionId" = p.id
  );

INSERT INTO "RolePermission" ("id", "roleId", "permissionId")
SELECT 'rp_view_clients', r.id, p.id
FROM "Role" r
JOIN "Permission" p ON p.name = 'view_clients'
WHERE r.name = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM "RolePermission" rp
    WHERE rp."roleId" = r.id AND rp."permissionId" = p.id
  );

INSERT INTO "RolePermission" ("id", "roleId", "permissionId")
SELECT 'rp_update_clients', r.id, p.id
FROM "Role" r
JOIN "Permission" p ON p.name = 'update_clients'
WHERE r.name = 'admin'
  AND NOT EXISTS (
    SELECT 1 FROM "RolePermission" rp
    WHERE rp."roleId" = r.id AND rp."permissionId" = p.id
  );
