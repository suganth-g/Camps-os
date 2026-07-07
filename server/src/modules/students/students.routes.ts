import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';
import { Role } from '@prisma/client';

const router = Router();

// Get all students
router.get('/', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN, Role.FACULTY), asyncHandler(async (req, res) => {
  const { page = '1', limit = '20', department, batch, search, semester } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (department) where.departmentId = department;
  if (batch) where.batch = batch;
  if (semester) where.semester = Number(semester);
  if (search) {
    where.OR = [
      { user: { name: { contains: search as string, mode: 'insensitive' } } },
      { user: { email: { contains: search as string, mode: 'insensitive' } } },
      { enrollmentNo: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [students, total] = await Promise.all([
    prisma.student.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true, avatar: true, phone: true, status: true, createdAt: true } },
        department: { select: { id: true, name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.student.count({ where }),
  ]);

  res.json({
    success: true,
    students,
    pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
  });
}));

// Get single student
router.get('/:id', authenticate, asyncHandler(async (req, res) => {
  const student = await prisma.student.findUnique({
    where: { id: req.params.id },
    include: {
      user: { select: { id: true, name: true, email: true, avatar: true, phone: true, status: true, createdAt: true } },
      department: true,
      certificates: { orderBy: { issueDate: 'desc' } },
      attendances: { take: 30, orderBy: { date: 'desc' } },
    },
  });

  if (!student) {
    res.status(404).json({ success: false, error: 'Student not found' });
    return;
  }

  res.json({ success: true, student });
}));

// Update student profile
router.put('/:id', authenticate, asyncHandler(async (req, res) => {
  const { enrollmentNo, dateOfBirth, gender, address, departmentId, semester, section, batch, cgpa, bloodGroup, guardianName, guardianPhone, skills, bio, linkedinUrl, githubUrl, portfolioUrl } = req.body;

  const student = await prisma.student.update({
    where: { id: req.params.id },
    data: {
      ...(enrollmentNo && { enrollmentNo }),
      ...(dateOfBirth && { dateOfBirth: new Date(dateOfBirth) }),
      ...(gender && { gender }),
      ...(address && { address }),
      ...(departmentId && { departmentId }),
      ...(semester !== undefined && { semester }),
      ...(section && { section }),
      ...(batch && { batch }),
      ...(cgpa !== undefined && { cgpa }),
      ...(bloodGroup && { bloodGroup }),
      ...(guardianName && { guardianName }),
      ...(guardianPhone && { guardianPhone }),
      ...(skills && { skills }),
      ...(bio && { bio }),
      ...(linkedinUrl !== undefined && { linkedinUrl }),
      ...(githubUrl !== undefined && { githubUrl }),
      ...(portfolioUrl !== undefined && { portfolioUrl }),
    },
    include: {
      user: { select: { id: true, name: true, email: true, avatar: true } },
      department: true,
    },
  });

  res.json({ success: true, student });
}));

// Get student attendance summary
router.get('/:id/attendance', authenticate, asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const where: any = { studentId: req.params.id };
  
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from as string);
    if (to) where.date.lte = new Date(to as string);
  }

  const attendances = await prisma.attendance.findMany({
    where,
    include: { course: { select: { name: true, code: true } } },
    orderBy: { date: 'desc' },
  });

  const total = attendances.length;
  const present = attendances.filter(a => a.status === 'PRESENT').length;
  const absent = attendances.filter(a => a.status === 'ABSENT').length;
  const late = attendances.filter(a => a.status === 'LATE').length;
  const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

  res.json({
    success: true,
    summary: { total, present, absent, late, percentage },
    records: attendances,
  });
}));

export default router;
