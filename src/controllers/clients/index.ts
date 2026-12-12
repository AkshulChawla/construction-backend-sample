import { AuthRequest } from '@/middleware/Auth';
import { created, error, prisma, success } from '@/Utils';
import { Response } from 'express';
import logger from '@/config/logger';

const clientListInclude = {
  _count: {
    select: { projects: true },
  },
} as const;

const clientDetailInclude = {
  _count: {
    select: { projects: true },
  },
  projects: {
    select: {
      id: true,
      name: true,
      projectId: true,
      status: true,
      location: true,
    },
    orderBy: { createdAt: 'desc' as const },
  },
};

// Create client — the person/company a project is built for
export const createClient = async (req: AuthRequest, res: Response) => {
  try {
    const {
      name,
      contactPerson,
      phone,
      email,
      address,
      city,
      state,
      country,
      zipCode,
      gstNumber,
      panNumber,
      notes,
    } = req.body;

    if (!name) {
      return error(res, 'Client name is required', 400);
    }

    const existingClient = await prisma.clients.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive',
        },
      },
    });

    if (existingClient) {
      return error(res, 'Client with this name already exists', 400);
    }

    const client = await prisma.clients.create({
      data: {
        name,
        contactPerson,
        phone,
        email,
        address,
        city,
        state,
        country,
        zipCode,
        gstNumber,
        panNumber,
        notes,
        status: 'ACTIVE',
      },
      include: clientListInclude,
    });

    return created(res, 'Client created successfully', client);
  } catch (err) {
    logger.error(err);
    return error(res, 'Failed to create client', 500);
  }
};

// List clients (optional filters: status, search)
export const getAllClients = async (req: AuthRequest, res: Response) => {
  try {
    const { status, search } = req.query;
    const where: any = {};

    if (status) {
      where.status = (status as string).toUpperCase();
    }

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { email: { contains: search as string, mode: 'insensitive' } },
        { phone: { contains: search as string, mode: 'insensitive' } },
        { contactPerson: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const clients = await prisma.clients.findMany({
      where,
      include: clientListInclude,
      orderBy: { createdAt: 'desc' },
    });

    return success(res, 'Clients fetched successfully', clients);
  } catch (err) {
    logger.error(err);
    return error(res, 'Failed to fetch clients', 500);
  }
};

// Get client by ID, including linked projects
export const getClientById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const client = await prisma.clients.findUnique({
      where: { id: id as string },
      include: clientDetailInclude,
    });

    if (!client) {
      return error(res, 'Client not found', 404);
    }

    return success(res, 'Client fetched successfully', client);
  } catch (err) {
    logger.error(err);
    return error(res, 'Failed to fetch client', 500);
  }
};

// Update client details / status
export const updateClient = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const {
      name,
      contactPerson,
      phone,
      email,
      address,
      city,
      state,
      country,
      zipCode,
      gstNumber,
      panNumber,
      notes,
      status,
    } = req.body;

    const existingClient = await prisma.clients.findUnique({
      where: { id: id as string },
    });

    if (!existingClient) {
      return error(res, 'Client not found', 404);
    }

    if (name && name !== existingClient.name) {
      const duplicateClient = await prisma.clients.findFirst({
        where: {
          name: { equals: name, mode: 'insensitive' },
          id: { not: id as string },
        },
      });

      if (duplicateClient) {
        return error(res, 'Client with this name already exists', 400);
      }
    }

    if (status && !['ACTIVE', 'INACTIVE'].includes(status)) {
      return error(res, 'Status must be ACTIVE or INACTIVE', 400);
    }

    const updateData: any = {};

    if (name !== undefined) updateData.name = name;
    if (contactPerson !== undefined) updateData.contactPerson = contactPerson;
    if (phone !== undefined) updateData.phone = phone;
    if (email !== undefined) updateData.email = email;
    if (address !== undefined) updateData.address = address;
    if (city !== undefined) updateData.city = city;
    if (state !== undefined) updateData.state = state;
    if (country !== undefined) updateData.country = country;
    if (zipCode !== undefined) updateData.zipCode = zipCode;
    if (gstNumber !== undefined) updateData.gstNumber = gstNumber;
    if (panNumber !== undefined) updateData.panNumber = panNumber;
    if (notes !== undefined) updateData.notes = notes;
    if (status !== undefined) updateData.status = status;

    const updatedClient = await prisma.clients.update({
      where: { id: id as string },
      data: updateData,
      include: clientListInclude,
    });

    return success(res, 'Client updated successfully', updatedClient);
  } catch (err) {
    logger.error(err);
    return error(res, 'Failed to update client', 500);
  }
};
