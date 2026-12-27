import { Category } from '../models/Category.js';
import { Comment } from '../models/Comment.js';
import { Ticket } from '../models/Ticket.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

const relations = [
  { path: 'createdBy', select: 'name email role' },
  { path: 'assignedTo', select: 'name email role' },
  { path: 'category', select: 'name description' }
];

export function ticketAccessFilter(user) {
  if (user.role === 'ADMIN') return {};
  if (user.role === 'TECHNICIAN') return { assignedTo: user.userId };
  return { createdBy: user.userId };
}

export async function listTickets(user, { status, priority, category } = {}) {
  const filter = ticketAccessFilter(user);
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  return Ticket.find(filter).populate(relations).sort({ createdAt: -1 });
}

export async function findTicket(id) {
  const ticket = await Ticket.findById(id).populate(relations);
  if (!ticket) throw new HttpError(404, 'Ticket introuvable');
  return ticket;
}

export async function assertTicketAccess(ticket, user) {
  if (user.role === 'ADMIN') return;
  const ownerId = ticket.createdBy?._id?.toString() || ticket.createdBy.toString();
  const assigneeId = ticket.assignedTo?._id?.toString() || ticket.assignedTo?.toString();
  const userId = user.userId;
  if ((user.role === 'USER' && ownerId === userId) ||
      (user.role === 'TECHNICIAN' && assigneeId === userId)) return;
  throw new HttpError(403, 'Accès interdit à ce ticket');
}

export async function createTicket(data = {}, userId) {
  if (typeof data?.title !== 'string' || !data.title.trim() || !data.category) {
    throw new HttpError(400, 'title et category sont obligatoires');
  }
  if (!await Category.exists({ _id: data.category })) {
    throw new HttpError(404, 'Catégorie introuvable');
  }
  const ticket = await Ticket.create({
    title: data.title,
    description: data.description || '',
    priority: data.priority || 'MEDIUM',
    category: data.category,
    createdBy: userId
  });
  return ticket.populate(relations);
}

export async function replaceTicket(id, data = {}) {
  if (typeof data?.title !== 'string' || !data.title.trim() || !data.status || !data.priority || !data.category) {
    throw new HttpError(400, 'title, status, priority et category sont obligatoires');
  }
  if (!await Category.exists({ _id: data.category })) {
    throw new HttpError(404, 'Catégorie introuvable');
  }
  const updated = await Ticket.findByIdAndUpdate(id, {
    title: data.title,
    description: data.description || '',
    status: data.status,
    priority: data.priority,
    category: data.category
  }, { returnDocument: 'after', runValidators: true }).populate(relations);
  if (!updated) throw new HttpError(404, 'Ticket introuvable');
  return updated;
}

export async function changeTicketStatus(id, status) {
  if (typeof status !== 'string' || !status) throw new HttpError(400, 'status obligatoire');
  const updated = await Ticket.findByIdAndUpdate(id, { status }, {
    returnDocument: 'after',
    runValidators: true
  }).populate(relations);
  if (!updated) throw new HttpError(404, 'Ticket introuvable');
  return updated;
}

export async function assignTicket(id, technicianId) {
  if (typeof technicianId !== 'string' || !technicianId) {
    throw new HttpError(400, 'technicianId obligatoire');
  }
  const technician = await User.findOne({ _id: technicianId, role: 'TECHNICIAN' });
  if (!technician) throw new HttpError(404, 'Technicien introuvable');
  const updated = await Ticket.findByIdAndUpdate(id, { assignedTo: technicianId }, { returnDocument: 'after' })
    .populate(relations);
  if (!updated) throw new HttpError(404, 'Ticket introuvable');
  return updated;
}

export async function deleteTicket(id) {
  const deleted = await Ticket.findByIdAndDelete(id);
  if (!deleted) throw new HttpError(404, 'Ticket introuvable');
  await Comment.deleteMany({ ticket: deleted._id });
  return deleted;
}

export function listTicketComments(ticketId) {
  return Comment.find({ ticket: ticketId })
    .populate('author', 'name email role')
    .sort({ createdAt: 1 });
}

export async function addTicketComment(ticketId, message, authorId) {
  if (typeof message !== 'string' || !message.trim()) {
    throw new HttpError(400, 'message obligatoire');
  }
  if (!await Ticket.exists({ _id: ticketId })) throw new HttpError(404, 'Ticket introuvable');
  const comment = await Comment.create({ message, ticket: ticketId, author: authorId });
  return comment.populate('author', 'name email role');
}
