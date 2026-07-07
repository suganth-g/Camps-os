import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';
import { Role } from '@prisma/client';

const router = Router();

// Get all users (Admin only)
router.get('/', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const { page = '1', limit = '20', role, status, search } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (role) where.role = role;
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search as string, mode: 'insensitive' } },
      { email: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true, name: true, email: true, avatar: true, phone: true,
        role: true, status: true, emailVerified: true, lastLoginAt: true, createdAt: true,
        student: { select: { enrollmentNo: true, department: { select: { name: true, code: true } } } },
        faculty: { select: { employeeId: true, designation: true, department: { select: { name: true, code: true } } } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.user.count({ where }),
  ]);

  res.json({
    success: true,
    users,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    },
  });
}));

// Approve user (Admin only)
router.put('/:id/approve', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { status: 'ACTIVE' },
    select: { id: true, name: true, email: true, role: true, status: true },
  });

  // Create notification for the user
  await prisma.notification.create({
    data: {
      userId: user.id,
      title: 'Account Approved',
      message: 'Your CampusOS account has been approved. You can now log in.',
      type: 'SUCCESS',
    },
  });

  res.json({ success: true, user, message: 'User approved successfully' });
}));

// Suspend user
router.put('/:id/suspend', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { status: 'SUSPENDED' },
    select: { id: true, name: true, email: true, role: true, status: true },
  });
  res.json({ success: true, user, message: 'User suspended' });
}));

// Update user profile
router.put('/:id', authenticate, asyncHandler(async (req, res) => {
  const isAdmin = ['SUPER_ADMIN', 'ADMIN'].includes(req.user!.role);
  const isOwner = req.user!.userId === req.params.id;

  if (!isAdmin && !isOwner) {
    res.status(403).json({ success: false, error: 'Forbidden' });
    return;
  }

  const { name, phone, avatar } = req.body;
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: { ...(name && { name }), ...(phone && { phone }), ...(avatar && { avatar }) },
    select: {
      id: true, name: true, email: true, avatar: true, phone: true,
      role: true, status: true, createdAt: true,
    },
  });

  res.json({ success: true, user });
}));

// Delete user (Super Admin only)
router.delete('/:id', authenticate, authorize(Role.SUPER_ADMIN), asyncHandler(async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'User deleted successfully' });
}));

export default router;
