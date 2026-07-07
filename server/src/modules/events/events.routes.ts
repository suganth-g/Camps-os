import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';
import { Role } from '@prisma/client';

const router = Router();

// Get all events
router.get('/', authenticate, asyncHandler(async (req, res) => {
  const { page = '1', limit = '20', status, department, search, upcoming } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (status) where.status = status;
  if (department) where.departmentId = department;
  if (upcoming === 'true') where.startDate = { gte: new Date() };
  if (search) {
    where.OR = [
      { title: { contains: search as string, mode: 'insensitive' } },
      { description: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [events, total] = await Promise.all([
    prisma.event.findMany({
      where,
      include: {
        department: { select: { name: true, code: true } },
        club: { select: { name: true, logo: true } },
        _count: { select: { registrations: true, feedback: true } },
      },
      orderBy: { startDate: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.event.count({ where }),
  ]);

  res.json({
    success: true,
    events,
    pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
  });
}));

// Create event
router.post('/', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN, Role.FACULTY, Role.CLUB_COORDINATOR), asyncHandler(async (req, res) => {
  const { title, description, shortDesc, coverImage, location, venue, startDate, endDate, maxAttendees, isPublic, entryFee, tags, departmentId, clubId } = req.body;

  const event = await prisma.event.create({
    data: {
      title, description, shortDesc, coverImage, location, venue,
      startDate: new Date(startDate), endDate: new Date(endDate),
      maxAttendees, isPublic, entryFee, tags, departmentId, clubId,
      createdById: req.user!.userId,
      status: 'PUBLISHED',
    },
    include: {
      _count: { select: { registrations: true } },
    },
  });

  // Log activity
  await prisma.activityLog.create({
    data: {
      userId: req.user!.userId,
      action: 'Event created',
      entity: 'event',
      entityId: event.id,
      metadata: { title: event.title },
    },
  });

  res.status(201).json({ success: true, event });
}));

// Get single event
router.get('/:id', authenticate, asyncHandler(async (req, res) => {
  const event = await prisma.event.findUnique({
    where: { id: req.params.id },
    include: {
      department: true,
      club: true,
      registrations: {
        include: { user: { select: { id: true, name: true, avatar: true, email: true } } },
        orderBy: { createdAt: 'desc' },
      },
      feedback: { orderBy: { createdAt: 'desc' } },
      _count: { select: { registrations: true, feedback: true } },
    },
  });

  if (!event) {
    res.status(404).json({ success: false, error: 'Event not found' });
    return;
  }

  res.json({ success: true, event });
}));

// Register for event
router.post('/:id/register', authenticate, asyncHandler(async (req, res) => {
  const event = await prisma.event.findUnique({
    where: { id: req.params.id },
    include: { _count: { select: { registrations: true } } },
  });

  if (!event) {
    res.status(404).json({ success: false, error: 'Event not found' });
    return;
  }

  const registrationStatus = event.maxAttendees && event._count.registrations >= event.maxAttendees
    ? 'WAITLISTED'
    : 'REGISTERED';

  const registration = await prisma.eventRegistration.create({
    data: {
      eventId: req.params.id,
      userId: req.user!.userId,
      status: registrationStatus,
    },
  });

  res.status(201).json({ success: true, registration, message: registrationStatus === 'WAITLISTED' ? 'Added to waitlist' : 'Registered successfully' });
}));

// Check in to event (QR)
router.post('/:id/checkin', authenticate, asyncHandler(async (req, res) => {
  const registration = await prisma.eventRegistration.updateMany({
    where: {
      eventId: req.params.id,
      userId: req.user!.userId,
      status: { in: ['REGISTERED', 'WAITLISTED'] },
    },
    data: { status: 'CHECKED_IN', checkedInAt: new Date() },
  });

  if (registration.count === 0) {
    res.status(404).json({ success: false, error: 'Registration not found' });
    return;
  }

  res.json({ success: true, message: 'Checked in successfully' });
}));

// Submit feedback
router.post('/:id/feedback', authenticate, asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  
  const feedback = await prisma.eventFeedback.create({
    data: {
      eventId: req.params.id,
      userId: req.user!.userId,
      rating,
      comment,
    },
  });

  res.status(201).json({ success: true, feedback });
}));

// Update event
router.put('/:id', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN, Role.FACULTY, Role.CLUB_COORDINATOR), asyncHandler(async (req, res) => {
  const event = await prisma.event.update({
    where: { id: req.params.id },
    data: req.body,
    include: { _count: { select: { registrations: true } } },
  });
  res.json({ success: true, event });
}));

// Delete event
router.delete('/:id', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  await prisma.event.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Event deleted' });
}));

export default router;
