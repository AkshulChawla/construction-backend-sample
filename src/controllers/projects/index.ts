import { AuthRequest } from '@/middleware/Auth';
import { created, error, generateProjectId, prisma, success } from '@/Utils';
import { TaskStatus } from '@prisma/client';
import { Response } from 'express';

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const {
      name,
      description,
      startDate,
      endDate,
      managerId,
      teamId,
      clientId,
      budget,
      location,
    } = req.body;

    if (clientId) {
      const client = await prisma.clients.findUnique({
        where: { id: clientId },
      });

      if (!client) {
        return error(res, 'Client not found', 404);
      }

      if (client.status !== 'ACTIVE') {
        return error(res, 'Client must be ACTIVE to be attached to a project', 400);
      }
    }

    const projectId = await generateProjectId(name);

    const proj = await prisma.projects.create({
      data: {
        createdById: req.userId as any,
        name,
        description,
        startDate,
        projectId,
        budget,
        location,
        endDate,
        managerId,
        teamId,
        clientId: clientId || null,
      },
    });

    return created(res, 'Project Created!', proj);
  } catch (err) {
    console.log(err);
    return error(res, 'Failed to create project', 400);
  }
};

export const getMyProjects = async (req: AuthRequest, res: Response) => {
  try {
    const { projectType } = req.query;

    let where: any;

    if (projectType === 'managed') {
      where = {
        managerId: req.userId as any,
      };
    } else if (projectType === 'created') {
      where = {
        createdById: req.userId as any,
      };
    } else {
      where = {
        OR: [
          { managerId: req.userId as any },
          { createdById: req.userId as any },
        ],
      };
    }

    const projs = await prisma.projects.findMany({
      where,
      include: {
        manager: {
          select: {
            id: true,
            name: true,
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            contactPerson: true,
            phone: true,
            email: true,
          },
        },
        team: {
          select: {
            id: true,
            name: true,
            TeamPeoples: {
              select: {
                labour: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
        tasks: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const projects = projs.map((project) => {
      const completedTasks = project.tasks.filter(
        (task) => task.status === TaskStatus.COMPLETED
      ).length;
      const totalTasks = project.tasks.length;

      delete (project as any)?.tasks;
      return {
        ...project,
        progress: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,
        completedTasks,
        totalTasks,
      };
    });

    return success(res, 'My Projects Fetched', projects);
  } catch (err) {
    console.log(err);
    return error(res, 'Failed to fetch my projects', 400);
  }
};

// get all projects

export const getAllProjects = async (req: AuthRequest, res: Response) => {
  try {
    const projs = await prisma.projects.findMany({
      include: {
        manager: {
          select: {
            id: true,
            name: true,
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            contactPerson: true,
            phone: true,
            email: true,
          },
        },
        team: {
          select: {
            id: true,
            name: true,
            TeamPeoples: {
              select: {
                labour: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
        tasks: true,
      },
      orderBy: {
        createdAt: 'desc',
      }
    });

    const project = projs.map((project) => {

      const completedTasks = project.tasks.filter(
        (task) => task.status === TaskStatus.COMPLETED
      ).length;
      const totalTasks = project.tasks.length;

      delete (project as any)?.tasks;
      return {
        ...project,
        progress: (completedTasks / totalTasks) * 100,
        completedTasks,
        totalTasks
      };
    });

    return success(res, 'All Projects Fetched', project);
  } catch (err) {
    console.log(err);
    return error(res, 'Failed to get all projects', 400);
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  try {
    const data = req.body;

    if (data.clientId) {
      const client = await prisma.clients.findUnique({
        where: { id: data.clientId },
      });

      if (!client) {
        return error(res, 'Client not found', 404);
      }

      if (client.status !== 'ACTIVE') {
        return error(res, 'Client must be ACTIVE to be attached to a project', 400);
      }
    }

    await prisma.projects.update({
      where: {
        id: req.params.id as any,
      },
      data,
    });
    return success(res, 'Project updated successfully');
  } catch (err) {
    console.log(err);
    return error(res, 'Failed to update project', 400);
  }
};