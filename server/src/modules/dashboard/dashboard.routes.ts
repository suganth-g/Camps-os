import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';

const router = Router();

// Get dashboard analytics
router.get('/stats', authenticate, asyncHandler(async (req, res) => {
  const [
    totalUsers,
    totalStudents,
    totalFaculty,
    totalDepartments,
    totalEvents,
    totalClubs,
    totalComplaints,
    pendingApprovals,
    activeStudents,
    recentEvents,
    recentActivity,
    departmentStats,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.student.count(),
    prisma.faculty.count(),
    prisma.department.count({ where: { isActive: true } }),
    prisma.event.count(),
    prisma.club.count({ where: { isActive: true } }),
    prisma.complaint.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
    prisma.user.count({ where: { status: 'PENDING' } }),
    prisma.user.count({ where: { status: 'ACTIVE', role: 'STUDENT' } }),
    prisma.event.findMany({
      where: { status: { in: ['PUBLISHED', 'ONGOING'] } },
      orderBy: { startDate: 'asc' },
      take: 5,
      select: {
        id: true, title: true, startDate: true, endDate: true, status: true, location: true, coverImage: true,
        _count: { select: { registrations: true } },
      },
    }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: { user: { select: { id: true, name: true, avatar: true, role: true } } },
    }),
    prisma.department.findMany({
      where: { isActive: true },
      select: {
        id: true, name: true, code: true,
        _count: { select: { students: true, faculty: true, courses: true } },
      },
      orderBy: { name: 'asc' },
    }),
  ]);

  // Monthly user registrations (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  
  const monthlyRegistrations = await prisma.user.groupBy({
    by: ['createdAt'],
    where: { createdAt: { gte: sixMonthsAgo } },
    _count: true,
  });

  res.json({
    success: true,
    stats: {
      totalUsers,
      totalStudents,
      totalFaculty,
      totalDepartments,
      totalEvents,
      totalClubs,
      totalComplaints,
      pendingApprovals,
      activeStudents,
    },
    recentEvents,
    recentActivity,
    departmentStats,
    monthlyRegistrations,
  });
}));

// Get role-specific dashboard data
router.get('/my', authenticate, asyncHandler(async (req, res) => {
  const { userId, role } = req.user!;

  if (role === 'STUDENT') {
    const student = await prisma.student.findUnique({
      where: { userId },
      include: {
        department: true,
        attendances: { take: 10, orderBy: { date: 'desc' }, include: { course: { select: { name: true, code: true } } } },
        certificates: { take: 5, orderBy: { issueDate: 'desc' } },
      },
    });

    const totalAttendance = await prisma.attendance.count({ where: { studentId: student?.id } });
    const presentCount = await prisma.attendance.count({ where: { studentId: student?.id, status: 'PRESENT' } });
    const attendancePercentage = totalAttendance > 0 ? Math.round((presentCount / totalAttendance) * 100) : 0;

    const upcomingEvents = await prisma.event.findMany({
      where: { status: 'PUBLISHED', startDate: { gte: new Date() } },
      take: 5,
      orderBy: { startDate: 'asc' },
    });

    const notifications = await prisma.notification.findMany({
      where: { userId, isRead: false },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    res.json({
      success: true,
      student,
      attendancePercentage,
      upcomingEvents,
      notifications,
    });
  } else if (role === 'FACULTY') {
    const faculty = await prisma.faculty.findUnique({
      where: { userId },
      include: { department: true, courses: true },
    });

    const notifications = await prisma.notification.findMany({
      where: { userId, isRead: false },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    res.json({ success: true, faculty, notifications });
  } else {
    // Admin/Super Admin — redirect to /stats
    res.json({ success: true, message: 'Use /api/dashboard/stats for admin data' });
  }
}));

export default router;
