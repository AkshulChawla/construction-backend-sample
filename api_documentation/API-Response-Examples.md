# API Response Examples

Dummy JSON only. Shapes match controller `success`/`created`/`error` calls and Prisma `select`/`include` used in this codebase.

Signed URLs below are placeholders (`X-Amz-Signature=dummy`), not real credentials.

## GET /

**200 success**

```json
{
  "message": "🚀 API is running",
  "swagger": "/api-docs",
  "openapi": "/api-docs.json"
}
```

## GET /api/health

**200 success**

```json
"🚀 Backend is healthy"
```

## GET /v1/api/health

**200 success**

```json
{
  "status": "ok",
  "database": "connected",
  "swagger": "/api-docs",
  "openapi": "/api-docs.json"
}
```

**Errors**

503:

```json
{
  "status": "error",
  "database": "disconnected"
}
```

## GET /api-docs

**200 success**

```json
"<html>Swagger UI</html>"
```

## GET /api-docs.json

**200 success**

```json
{
  "openapi": "3.0.3",
  "info": {
    "title": "KGN Construction Management API"
  }
}
```

## POST /v1/api/auth/signup

**201 success**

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

**Errors**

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

## POST /v1/api/auth/login

**200 success**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt>"
  }
}
```

**Errors**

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

## POST /v1/api/auth/create-password

**201 success**

```json
{
  "success": true,
  "message": "Password Created"
}
```

**Errors**

400:

```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

## PUT /v1/api/auth/change-admin-password

**200 success**

```json
{
  "success": true,
  "message": "Admin password changed successfully"
}
```

**Errors**

401:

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

## PUT /v1/api/auth/change-user-password

**200 success**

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

**Errors**

401:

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

## GET /v1/api/auth/me

**200 success**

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

**Errors**

401:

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

## GET /v1/api/users

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/users/{id}

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/users/{id}

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/users/labour

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## PUT /v1/api/users/labour/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/users/list/labours

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/users/list/managers

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/projects

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/projects

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/projects/all

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "message": "Insufficient Permissions"
}
```

## PUT /v1/api/projects/{id}

**200 success**

```json
{
  "success": true,
  "message": "Project updated successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/teams

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/teams/all

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/teams/add-member

**200 success**

```json
{
  "success": true,
  "message": "Team members added",
  "data": {
    "count": 1
  }
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## PUT /v1/api/teams/assign-project

**200 success**

```json
{
  "success": true,
  "message": "Project Assigned to team"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/teams/members/{teamId}

**200 success**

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

**Errors**

401:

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

## POST /v1/api/tasks

**201 success**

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

**Errors**

401:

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

## GET /v1/api/tasks

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/tasks/my

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/tasks/created-by-me

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/tasks/{id}

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/tasks/{id}

**200 success**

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

**Errors**

401:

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

## DELETE /v1/api/tasks/{id}

**200 success**

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": null
}
```

**Errors**

401:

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

## POST /v1/api/tasks/{id}/updates

**201 success**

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

**Errors**

401:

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

## GET /v1/api/tasks/{id}/updates

**200 success**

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

**Errors**

401:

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

## GET /v1/api/tasks/project/{projectId}/updates

**200 success**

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

**Errors**

401:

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

## GET /v1/api/tasks/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/roles-permissions/roles

**201 success**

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

**Errors**

401:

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

## GET /v1/api/roles-permissions/roles

**200 success**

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

## GET /v1/api/roles-permissions/roles/{id}

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/roles-permissions/roles/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## DELETE /v1/api/roles-permissions/roles/{id}

**200 success**

```json
{
  "success": true,
  "message": "Role deleted successfully"
}
```

**Errors**

401:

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

## POST /v1/api/roles-permissions/permissions

**201 success**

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

**Errors**

401:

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

## GET /v1/api/roles-permissions/permissions

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/roles-permissions/roles/assign-permissions

**200 success**

```json
{
  "success": true,
  "message": "Permissions assigned to role successfully",
  "data": {
    "count": 1
  }
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## DELETE /v1/api/roles-permissions/roles/remove-permission

**200 success**

```json
{
  "success": true,
  "message": "Permission removed from role successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/roles-permissions/users/assign-role

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/material-requests

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/material-requests

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/material-requests/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/material-requests/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "message": "Insufficient Permissions"
}
```

## PUT /v1/api/material-requests/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PATCH /v1/api/material-requests/{id}/status

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/material-requests/{id}

**200 success**

```json
{
  "success": true,
  "message": "Material request deleted successfully",
  "data": null
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/material-requests/{id}/items

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PUT /v1/api/material-requests/items/{itemId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/material-requests/items/{itemId}

**200 success**

```json
{
  "success": true,
  "message": "Item deleted successfully",
  "data": null
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/ai

**200 success**

```json
{
  "success": true,
  "message": "BOQ uploaded and tasks created successfully"
}
```

**Errors**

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

## POST /v1/api/boq/upload

**200 success**

```json
{
  "success": true,
  "message": "BOQ uploaded and tasks created successfully"
}
```

**Errors**

401:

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

## GET /v1/api/boq/download/{id}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/boq/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/boq/project/{projectId}/file

**200 success**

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

**Errors**

401:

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

## GET /v1/api/boq/{id}

**200 success**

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

**Errors**

401:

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

## POST /v1/api/files/upload

**200 success**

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

**Errors**

401:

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

## GET /v1/api/files/project/{projectId}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/files/download/{id}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/files/{id}

**200 success**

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

**Errors**

401:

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

## DELETE /v1/api/files/{id}

**200 success**

```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

**Errors**

401:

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

## DELETE /v1/api/files

**200 success**

```json
{
  "success": true,
  "message": "1 file(s) deleted successfully"
}
```

**Errors**

401:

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

## POST /v1/api/purchase-orders

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/purchase-orders

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/purchase-orders/material-request/{materialRequestId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/purchase-orders/{id}

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/purchase-orders/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PATCH /v1/api/purchase-orders/{id}/status

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/purchase-orders/{id}

**200 success**

```json
{
  "success": true,
  "message": "Purchase order deleted successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/purchase-orders/{id}/items

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PUT /v1/api/purchase-orders/items/{itemId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/purchase-orders/items/{itemId}

**200 success**

```json
{
  "success": true,
  "message": "Item deleted successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/grn

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/grn

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/grn/purchase-order/{purchaseOrderId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/grn/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/grn/summary/purchase-order/{purchaseOrderId}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/grn/{id}

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/grn/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PATCH /v1/api/grn/{id}/status

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/grn/{id}

**200 success**

```json
{
  "success": true,
  "message": "GRN deleted successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/vendors/active

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## POST /v1/api/vendors

**201 success**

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

**Errors**

401:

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

## GET /v1/api/vendors

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/vendors/{id}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/vendors/{id}/stats

**200 success**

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

**Errors**

401:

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

## PUT /v1/api/vendors/{id}

**200 success**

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

**Errors**

401:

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

## PATCH /v1/api/vendors/{id}/status

**200 success**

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

**Errors**

401:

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

## PATCH /v1/api/vendors/{id}/approval-status

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/vendors/{id}

**200 success**

```json
{
  "success": true,
  "message": "Vendor deleted successfully"
}
```

**Errors**

401:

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

## GET /v1/api/inventory/items

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/inventory/stock/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/inventory/stock/material/{inventoryItemId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/inventory/movements

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "message": "Insufficient Permissions"
}
```

## POST /v1/api/inventory/issue

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/dashboard/stats

**200 success**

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

**Errors**

401:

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

## GET /v1/api/dashboard/project/{projectId}

**200 success**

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

**Errors**

401:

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

## GET /v1/api/dashboard/recent-activity

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## GET /v1/api/attendance/project/{projectId}/workers

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/attendance/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/attendance/project/{projectId}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/units

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/units

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

## PUT /v1/api/units/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PATCH /v1/api/units/{id}/status

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## DELETE /v1/api/units/{id}

**200 success**

```json
{
  "success": true,
  "message": "Unit deleted successfully"
}
```

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## POST /v1/api/clients

**201 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## GET /v1/api/clients

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

```json
{
  "message": "Insufficient Permissions"
}
```

## GET /v1/api/clients/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

## PUT /v1/api/clients/{id}

**200 success**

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

**Errors**

401:

```json
{
  "message": "Unauthorized User"
}
```

403:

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

