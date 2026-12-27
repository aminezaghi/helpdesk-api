import { Router } from 'express';
import {
  assignTicketToTechnician,
  createComment,
  createTicket,
  deleteTicket,
  getComments,
  getTicket,
  getTickets,
  updateTicket,
  updateTicketStatus
} from '../controllers/ticketController.js';
import { authenticate } from '../middleware/authenticate.js';
import { authorize } from '../middleware/authorize.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
router.use(authenticate);
router.get('/', asyncHandler(getTickets));
router.post('/', asyncHandler(createTicket));
router.get('/:id', asyncHandler(getTicket));
router.put('/:id', authorize('ADMIN'), asyncHandler(updateTicket));
router.patch('/:id/status', authorize('TECHNICIAN', 'ADMIN'), asyncHandler(updateTicketStatus));
router.patch('/:id/assign', authorize('ADMIN'), asyncHandler(assignTicketToTechnician));
router.delete('/:id', authorize('ADMIN'), asyncHandler(deleteTicket));
router.get('/:id/comments', asyncHandler(getComments));
router.post('/:id/comments', asyncHandler(createComment));

export default router;
