import {
  addTicketComment,
  assertTicketAccess,
  assignTicket,
  changeTicketStatus,
  createTicket as createTicketService,
  deleteTicket as deleteTicketService,
  findTicket,
  listTicketComments,
  listTickets,
  replaceTicket
} from '../services/ticketService.js';

export async function getTickets(req, res) {
  const tickets = await listTickets(req.user, req.query);
  return res.json(tickets);
}

export async function getTicket(req, res) {
  const ticket = await findTicket(req.params.id);
  await assertTicketAccess(ticket, req.user);
  return res.json(ticket);
}

export async function createTicket(req, res) {
  const ticket = await createTicketService(req.body ?? {}, req.user.userId);
  return res.status(201).json(ticket);
}

export async function updateTicket(req, res) {
  return res.json(await replaceTicket(req.params.id, req.body ?? {}));
}

export async function updateTicketStatus(req, res) {
  const existing = await findTicket(req.params.id);
  await assertTicketAccess(existing, req.user);
  return res.json(await changeTicketStatus(req.params.id, req.body?.status));
}

export async function assignTicketToTechnician(req, res) {
  return res.json(await assignTicket(req.params.id, req.body?.technicianId));
}

export async function deleteTicket(req, res) {
  const ticket = await deleteTicketService(req.params.id);
  return res.json({ message: 'Ticket supprimé', ticket });
}

export async function getComments(req, res) {
  const ticket = await findTicket(req.params.id);
  await assertTicketAccess(ticket, req.user);
  return res.json(await listTicketComments(ticket._id));
}

export async function createComment(req, res) {
  const ticket = await findTicket(req.params.id);
  await assertTicketAccess(ticket, req.user);
  const comment = await addTicketComment(ticket._id, req.body?.message, req.user.userId);
  return res.status(201).json(comment);
}
