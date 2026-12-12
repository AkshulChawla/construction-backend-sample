import { Router } from 'express';
import { authorize } from '@/middleware/Permissions';
import {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
} from '@/controllers/clients';

const clientRouter: any = Router();

clientRouter.post('/', authorize(['create_clients']), createClient);
clientRouter.get('/', authorize(['view_clients']), getAllClients);
clientRouter.get('/:id', authorize(['view_clients']), getClientById);
clientRouter.put('/:id', authorize(['update_clients']), updateClient);

export { clientRouter };
