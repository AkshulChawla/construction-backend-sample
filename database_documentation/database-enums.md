# KGN Construction Management — Database Enums

PostgreSQL enum types created by Prisma. Values are stored as the enum labels below (not integers).

**Source:** current `prisma/schema.prisma` after all migrations.  
**Count:** 13 live enum types.

The historical enum `InventoryTransactionType` was dropped with the old inventory tables in `20260724160000_po_grn_inventory_units_rework` and is **not** documented as current.

---

## 1. `LoginMethod`

How a user authenticates.

| Value | Meaning |
| --- | --- |
| `EMAIL` | Login identifier is an email (default) |
| `PHONE` | Login identifier is a phone number |

**Used by:** `Auth.loginWith` — default `EMAIL`

---

## 2. `Preiority`

Priority for tasks and material requests. The type name is spelled `Preiority` in Prisma and PostgreSQL.

| Value | Meaning |
| --- | --- |
| `LOW` | Lowest priority |
| `MEDIUM` | Normal priority |
| `HIGH` | Highest priority |

**Used by:**

| Table | Column | Default |
| --- | --- | --- |
| `Tasks` | `priority` | `LOW` |
| `MaterialRequest` | `priority` | `MEDIUM` |

---

## 3. `TaskStatus`

Lifecycle of a task or subtask.

| Value | Meaning |
| --- | --- |
| `NOTSTARTED` | Not begun (default) |
| `INPROGRESS` | In progress |
| `COMPLETED` | Finished |
| `ACTIONREQUIRED` | Needs attention |
| `ONHOLD` | Paused |

**Used by:**

| Table | Column | Default |
| --- | --- | --- |
| `Tasks` | `status` | `NOTSTARTED` |
| `SubTasks` | `status` | `NOTSTARTED` |

---

## 4. `Status`

Generic record status for users, labours, teams, clients, and units.

| Value | Meaning |
| --- | --- |
| `ACTIVE` | Usable (default) |
| `INACTIVE` | Disabled |
| `BLOCKED` | Blocked |
| `BUSY` | Busy |
| `ACTIONREQUIRED` | Needs attention |

**Used by:**

| Table | Column | Default |
| --- | --- | --- |
| `User` | `status` | `ACTIVE` |
| `labours` | `status` | `ACTIVE` |
| `Teams` | `status` | `ACTIVE` |
| `Clients` | `status` | `ACTIVE` |
| `Unit` | `status` | `ACTIVE` |

This is **not** the same type as `VendorStatus` or `ProjectStatus`.

---

## 5. `ProjectStatus`

Lifecycle of a construction project.

| Value | Meaning |
| --- | --- |
| `NOTSTARTED` | Not begun (default) |
| `INPROGRESS` | Active |
| `PAUSED` | Temporarily paused |
| `COMPLETED` | Finished |
| `ACTIONREQUIRED` | Needs attention |
| `ONHOLD` | On hold |
| `CANCELLED` | Cancelled |

**Used by:** `Projects.status` — default `NOTSTARTED`

---

## 6. `MaterialReqStatus`

Procurement pipeline for a material request.

| Value | Meaning |
| --- | --- |
| `PENDING` | Awaiting approval (default) |
| `APPROVED` | Approved; eligible for a purchase order |
| `REJECTED` | Rejected |
| `ORDERED` | At least one PO created |
| `DELIVERED` | Fully received |
| `CANCELLED` | Cancelled |

**Used by:** `MaterialRequest.status` — default `PENDING`

Application flow: creating a PO typically moves the request to `ORDERED`; completing GRN receipt can move it to `DELIVERED`.

---

## 7. `BOQStatus`

Processing state of an uploaded bill of quantities file.

| Value | Meaning |
| --- | --- |
| `PENDING` | Uploaded, not processed (default) |
| `PROCESSING` | AI/processing in progress |
| `PROCESSED` | Processing succeeded |
| `FAILED` | Processing failed |

**Used by:** `BOQ.status` — default `PENDING`

---

## 8. `PurchaseOrderStatus`

Lifecycle of a purchase order **after** the 2026-07 rework.

| Value | Meaning |
| --- | --- |
| `APPROVED` | Created and approved (default). There is no draft stage. |
| `SENT` | Sent to vendor |
| `PARTIALLY_RECEIVED` | Some quantity received via GRN |
| `RECEIVED` | Fully received |
| `CANCELLED` | Cancelled |

**Used by:** `PurchaseOrder.status` — default `APPROVED`

**Removed values** (migration `20260724160000_po_grn_inventory_units_rework`): `DRAFT`, `PENDING`. Existing rows with those labels were promoted to `APPROVED`.

---

## 9. `GRNStatus`

Lifecycle of a goods receipt note.

| Value | Meaning |
| --- | --- |
| `PENDING` | Recorded, not completed (default) |
| `COMPLETED` | Fully received |
| `PARTIALLY_RECEIVED` | Partial receipt |
| `REJECTED` | Rejected (application reverses related stock movements) |

**Used by:** `GRN.status` — default `PENDING`

---

## 10. `VendorStatus`

Operational status of a vendor (separate from approval).

| Value | Meaning |
| --- | --- |
| `ACTIVE` | Operational (default) |
| `INACTIVE` | Inactive |
| `BLOCKED` | Blocked |

**Used by:** `Vendor.status` — default `ACTIVE`

---

## 11. `VendorApprovalStatus`

Whether a vendor may be attached to a purchase order.

| Value | Meaning |
| --- | --- |
| `PENDING` | Not yet reviewed (default for new vendors) |
| `APPROVED` | May be used on POs (together with `VendorStatus = ACTIVE`) |
| `REJECTED` | Must not be used on new POs |

**Used by:** `Vendor.approvalStatus` — default `PENDING`  
**Added in:** `20260724160000_po_grn_inventory_units_rework` (existing vendors were set to `APPROVED`)

---

## 12. `AttendanceStatus`

Daily attendance mark for a labour on a project.

| Value | Meaning |
| --- | --- |
| `PRESENT` | Present |
| `ABSENT` | Absent |

**Used by:** `Attendance.status` — **no database default**; required on insert

---

## 13. `MovementType`

Direction of a stock ledger row.

| Value | Meaning |
| --- | --- |
| `IN` | Stock added (typically GRN received quantity) |
| `OUT` | Stock issued against a project |

**Used by:** `StockMovement.type` — **no database default**; required on insert

Current stock for a project + item = `SUM(quantity) WHERE type = IN` minus `SUM(quantity) WHERE type = OUT`. `GRNItem.damagedQuantity` does not create `IN` movements.

---

## Quick reference (column → enum)

| Table.column | Enum | Default |
| --- | --- | --- |
| `Auth.loginWith` | `LoginMethod` | `EMAIL` |
| `User.status` | `Status` | `ACTIVE` |
| `labours.status` | `Status` | `ACTIVE` |
| `Teams.status` | `Status` | `ACTIVE` |
| `Clients.status` | `Status` | `ACTIVE` |
| `Unit.status` | `Status` | `ACTIVE` |
| `Projects.status` | `ProjectStatus` | `NOTSTARTED` |
| `Tasks.priority` | `Preiority` | `LOW` |
| `Tasks.status` | `TaskStatus` | `NOTSTARTED` |
| `SubTasks.status` | `TaskStatus` | `NOTSTARTED` |
| `MaterialRequest.status` | `MaterialReqStatus` | `PENDING` |
| `MaterialRequest.priority` | `Preiority` | `MEDIUM` |
| `BOQ.status` | `BOQStatus` | `PENDING` |
| `Vendor.status` | `VendorStatus` | `ACTIVE` |
| `Vendor.approvalStatus` | `VendorApprovalStatus` | `PENDING` |
| `PurchaseOrder.status` | `PurchaseOrderStatus` | `APPROVED` |
| `GRN.status` | `GRNStatus` | `PENDING` |
| `Attendance.status` | `AttendanceStatus` | none |
| `StockMovement.type` | `MovementType` | none |
