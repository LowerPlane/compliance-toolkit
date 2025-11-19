import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3004;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const courses = [
  {
    id: 1,
    name: 'Security Awareness Fundamentals',
    description: 'Basic security awareness training covering common threats and best practices',
    category: 'Security Awareness',
    durationMinutes: 45,
    passingScore: 80,
    isRequired: true,
    expiryDays: 365,
    modules: ['Password Security', 'Phishing Awareness', 'Social Engineering', 'Physical Security'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    id: 2,
    name: 'GDPR Data Protection Training',
    description: 'Comprehensive training on GDPR requirements and data protection principles',
    category: 'Compliance',
    durationMinutes: 60,
    passingScore: 85,
    isRequired: true,
    expiryDays: 365,
    modules: ['GDPR Principles', 'Data Subject Rights', 'Lawful Processing', 'Data Breaches'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z'
  },
  {
    id: 3,
    name: 'Secure Coding Practices',
    description: 'Best practices for writing secure code and avoiding common vulnerabilities',
    category: 'Technical',
    durationMinutes: 90,
    passingScore: 75,
    isRequired: false,
    expiryDays: 730,
    modules: ['OWASP Top 10', 'Input Validation', 'Authentication', 'Cryptography Basics'],
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    id: 4,
    name: 'Incident Response Training',
    description: 'How to identify, report, and respond to security incidents',
    category: 'Security Awareness',
    durationMinutes: 30,
    passingScore: 80,
    isRequired: true,
    expiryDays: 365,
    modules: ['Incident Identification', 'Reporting Procedures', 'Response Steps', 'Post-Incident Review'],
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z'
  },
  {
    id: 5,
    name: 'Cloud Security Essentials',
    description: 'Security considerations for cloud computing environments',
    category: 'Technical',
    durationMinutes: 75,
    passingScore: 80,
    isRequired: false,
    expiryDays: 365,
    modules: ['Cloud Security Models', 'Identity Management', 'Data Encryption', 'Compliance in Cloud'],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-22T00:00:00Z'
  }
];

const enrollments = [
  { id: 1, userId: 'user-001', userName: 'John Doe', userEmail: 'john.doe@company.com', courseId: 1, enrolledAt: '2024-01-10T09:00:00Z', dueDate: '2024-02-10T23:59:59Z', status: 'completed' },
  { id: 2, userId: 'user-001', userName: 'John Doe', userEmail: 'john.doe@company.com', courseId: 2, enrolledAt: '2024-01-15T10:00:00Z', dueDate: '2024-02-15T23:59:59Z', status: 'in_progress' },
  { id: 3, userId: 'user-002', userName: 'Jane Smith', userEmail: 'jane.smith@company.com', courseId: 1, enrolledAt: '2024-01-10T09:00:00Z', dueDate: '2024-02-10T23:59:59Z', status: 'completed' },
  { id: 4, userId: 'user-002', userName: 'Jane Smith', userEmail: 'jane.smith@company.com', courseId: 3, enrolledAt: '2024-01-12T11:00:00Z', dueDate: '2024-02-12T23:59:59Z', status: 'in_progress' },
  { id: 5, userId: 'user-003', userName: 'Bob Wilson', userEmail: 'bob.wilson@company.com', courseId: 1, enrolledAt: '2024-01-10T09:00:00Z', dueDate: '2024-02-10T23:59:59Z', status: 'not_started' },
  { id: 6, userId: 'user-003', userName: 'Bob Wilson', userEmail: 'bob.wilson@company.com', courseId: 4, enrolledAt: '2024-01-18T14:00:00Z', dueDate: '2024-02-18T23:59:59Z', status: 'not_started' },
  { id: 7, userId: 'user-004', userName: 'Alice Brown', userEmail: 'alice.brown@company.com', courseId: 2, enrolledAt: '2024-01-15T10:00:00Z', dueDate: '2024-02-15T23:59:59Z', status: 'completed' },
  { id: 8, userId: 'user-004', userName: 'Alice Brown', userEmail: 'alice.brown@company.com', courseId: 5, enrolledAt: '2024-01-20T08:00:00Z', dueDate: '2024-02-20T23:59:59Z', status: 'in_progress' }
];

const completions = [
  { id: 1, enrollmentId: 1, userId: 'user-001', courseId: 1, completedAt: '2024-01-25T14:30:00Z', score: 92, passed: true, timeSpentMinutes: 42, certificateId: 'CERT-001-2024' },
  { id: 2, enrollmentId: 3, userId: 'user-002', courseId: 1, completedAt: '2024-01-28T16:15:00Z', score: 88, passed: true, timeSpentMinutes: 48, certificateId: 'CERT-002-2024' },
  { id: 3, enrollmentId: 7, userId: 'user-004', courseId: 2, completedAt: '2024-01-30T11:00:00Z', score: 95, passed: true, timeSpentMinutes: 55, certificateId: 'CERT-003-2024' }
];

let nextEnrollmentId = 9;
let nextCompletionId = 4;

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'training-tracker' });
});

// GET /api/courses - List training courses
app.get('/api/courses', (req: Request, res: Response) => {
  const { category, isRequired, search } = req.query;

  let result = [...courses];

  if (category) {
    result = result.filter(c => c.category === category);
  }

  if (isRequired !== undefined) {
    const required = isRequired === 'true';
    result = result.filter(c => c.isRequired === required);
  }

  if (search) {
    const searchLower = (search as string).toLowerCase();
    result = result.filter(c =>
      c.name.toLowerCase().includes(searchLower) ||
      c.description.toLowerCase().includes(searchLower)
    );
  }

  // Add enrollment stats to each course
  const enrichedCourses = result.map(course => {
    const courseEnrollments = enrollments.filter(e => e.courseId === course.id);
    const courseCompletions = completions.filter(c => c.courseId === course.id);

    return {
      ...course,
      stats: {
        totalEnrollments: courseEnrollments.length,
        completions: courseCompletions.length,
        inProgress: courseEnrollments.filter(e => e.status === 'in_progress').length,
        notStarted: courseEnrollments.filter(e => e.status === 'not_started').length,
        averageScore: courseCompletions.length > 0
          ? Math.round(courseCompletions.reduce((sum, c) => sum + c.score, 0) / courseCompletions.length)
          : null
      }
    };
  });

  res.json({
    courses: enrichedCourses,
    total: enrichedCourses.length
  });
});

// GET /api/courses/:id - Get course details
app.get('/api/courses/:id', (req: Request, res: Response) => {
  const courseId = parseInt(req.params.id);
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const courseEnrollments = enrollments.filter(e => e.courseId === courseId);
  const courseCompletions = completions.filter(c => c.courseId === courseId);

  res.json({
    ...course,
    stats: {
      totalEnrollments: courseEnrollments.length,
      completions: courseCompletions.length,
      inProgress: courseEnrollments.filter(e => e.status === 'in_progress').length,
      notStarted: courseEnrollments.filter(e => e.status === 'not_started').length,
      averageScore: courseCompletions.length > 0
        ? Math.round(courseCompletions.reduce((sum, c) => sum + c.score, 0) / courseCompletions.length)
        : null,
      passRate: courseCompletions.length > 0
        ? Math.round((courseCompletions.filter(c => c.passed).length / courseCompletions.length) * 100)
        : null
    },
    enrollments: courseEnrollments
  });
});

// GET /api/enrollments - List enrollments
app.get('/api/enrollments', (req: Request, res: Response) => {
  const { userId, courseId, status, overdue } = req.query;

  let result = [...enrollments];

  if (userId) {
    result = result.filter(e => e.userId === userId);
  }

  if (courseId) {
    result = result.filter(e => e.courseId === parseInt(courseId as string));
  }

  if (status) {
    result = result.filter(e => e.status === status);
  }

  if (overdue === 'true') {
    const now = new Date();
    result = result.filter(e =>
      e.status !== 'completed' && new Date(e.dueDate) < now
    );
  }

  // Enrich with course details
  const enrichedEnrollments = result.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.courseId);
    const completion = completions.find(c => c.enrollmentId === enrollment.id);

    return {
      ...enrollment,
      course: course ? {
        name: course.name,
        category: course.category,
        durationMinutes: course.durationMinutes
      } : null,
      completion: completion || null,
      isOverdue: enrollment.status !== 'completed' && new Date(enrollment.dueDate) < new Date()
    };
  });

  res.json({
    enrollments: enrichedEnrollments,
    total: enrichedEnrollments.length
  });
});

// POST /api/enrollments - Enroll user in course
app.post('/api/enrollments', (req: Request, res: Response) => {
  const { userId, userName, userEmail, courseId, dueDate } = req.body;

  // Validation
  if (!userId || !courseId) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['userId', 'courseId']
    });
  }

  const course = courses.find(c => c.id === courseId);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  // Check for existing enrollment
  const existingEnrollment = enrollments.find(
    e => e.userId === userId && e.courseId === courseId && e.status !== 'completed'
  );

  if (existingEnrollment) {
    return res.status(409).json({
      error: 'User is already enrolled in this course',
      existingEnrollmentId: existingEnrollment.id
    });
  }

  // Calculate due date (default: 30 days from now)
  const enrolledAt = new Date().toISOString();
  const calculatedDueDate = dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  const newEnrollment = {
    id: nextEnrollmentId++,
    userId,
    userName: userName || 'Unknown User',
    userEmail: userEmail || `${userId}@company.com`,
    courseId,
    enrolledAt,
    dueDate: calculatedDueDate,
    status: 'not_started'
  };

  enrollments.push(newEnrollment);

  res.status(201).json({
    message: 'User enrolled successfully',
    enrollment: {
      ...newEnrollment,
      course: {
        name: course.name,
        category: course.category,
        durationMinutes: course.durationMinutes
      }
    }
  });
});

// GET /api/completions - List completions
app.get('/api/completions', (req: Request, res: Response) => {
  const { userId, courseId, passed, startDate, endDate } = req.query;

  let result = [...completions];

  if (userId) {
    result = result.filter(c => c.userId === userId);
  }

  if (courseId) {
    result = result.filter(c => c.courseId === parseInt(courseId as string));
  }

  if (passed !== undefined) {
    const passedBool = passed === 'true';
    result = result.filter(c => c.passed === passedBool);
  }

  if (startDate) {
    result = result.filter(c => new Date(c.completedAt) >= new Date(startDate as string));
  }

  if (endDate) {
    result = result.filter(c => new Date(c.completedAt) <= new Date(endDate as string));
  }

  // Enrich with course and user details
  const enrichedCompletions = result.map(completion => {
    const course = courses.find(c => c.id === completion.courseId);
    const enrollment = enrollments.find(e => e.id === completion.enrollmentId);

    return {
      ...completion,
      course: course ? {
        name: course.name,
        category: course.category,
        passingScore: course.passingScore
      } : null,
      user: enrollment ? {
        name: enrollment.userName,
        email: enrollment.userEmail
      } : null
    };
  });

  res.json({
    completions: enrichedCompletions,
    total: enrichedCompletions.length
  });
});

// PUT /api/completions/:id - Mark course complete (update completion)
app.put('/api/completions/:id', (req: Request, res: Response) => {
  const completionId = parseInt(req.params.id);
  const { score, timeSpentMinutes } = req.body;

  const completion = completions.find(c => c.id === completionId);

  if (!completion) {
    return res.status(404).json({ error: 'Completion record not found' });
  }

  // Update completion
  if (score !== undefined) {
    completion.score = score;
    const course = courses.find(c => c.id === completion.courseId);
    completion.passed = course ? score >= course.passingScore : score >= 80;
  }

  if (timeSpentMinutes !== undefined) {
    completion.timeSpentMinutes = timeSpentMinutes;
  }

  res.json({
    message: 'Completion updated successfully',
    completion
  });
});

// POST /api/completions - Record a new completion
app.post('/api/completions', (req: Request, res: Response) => {
  const { enrollmentId, score, timeSpentMinutes } = req.body;

  if (!enrollmentId || score === undefined) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['enrollmentId', 'score']
    });
  }

  const enrollment = enrollments.find(e => e.id === enrollmentId);
  if (!enrollment) {
    return res.status(404).json({ error: 'Enrollment not found' });
  }

  // Check if already completed
  const existingCompletion = completions.find(c => c.enrollmentId === enrollmentId);
  if (existingCompletion) {
    return res.status(409).json({
      error: 'Course already completed',
      existingCompletionId: existingCompletion.id
    });
  }

  const course = courses.find(c => c.id === enrollment.courseId);
  const passed = course ? score >= course.passingScore : score >= 80;

  const newCompletion = {
    id: nextCompletionId++,
    enrollmentId,
    userId: enrollment.userId,
    courseId: enrollment.courseId,
    completedAt: new Date().toISOString(),
    score,
    passed,
    timeSpentMinutes: timeSpentMinutes || 0,
    certificateId: passed ? `CERT-${String(nextCompletionId - 1).padStart(3, '0')}-2024` : null
  };

  completions.push(newCompletion);

  // Update enrollment status
  enrollment.status = 'completed';

  res.status(201).json({
    message: passed ? 'Course completed successfully' : 'Course completed but did not pass',
    completion: {
      ...newCompletion,
      course: course ? {
        name: course.name,
        passingScore: course.passingScore
      } : null
    }
  });
});

// GET /api/stats - Get training statistics
app.get('/api/stats', (req: Request, res: Response) => {
  const totalUsers = [...new Set(enrollments.map(e => e.userId))].length;
  const totalEnrollments = enrollments.length;
  const totalCompletions = completions.length;
  const overdueCount = enrollments.filter(
    e => e.status !== 'completed' && new Date(e.dueDate) < new Date()
  ).length;

  const completionRate = totalEnrollments > 0
    ? Math.round((totalCompletions / totalEnrollments) * 100)
    : 0;

  const averageScore = completions.length > 0
    ? Math.round(completions.reduce((sum, c) => sum + c.score, 0) / completions.length)
    : 0;

  const passRate = completions.length > 0
    ? Math.round((completions.filter(c => c.passed).length / completions.length) * 100)
    : 0;

  res.json({
    totalUsers,
    totalCourses: courses.length,
    totalEnrollments,
    totalCompletions,
    overdueCount,
    completionRate,
    averageScore,
    passRate,
    byCategory: courses.reduce((acc: { [key: string]: any }, course) => {
      if (!acc[course.category]) {
        acc[course.category] = { courses: 0, enrollments: 0, completions: 0 };
      }
      acc[course.category].courses++;
      acc[course.category].enrollments += enrollments.filter(e => e.courseId === course.id).length;
      acc[course.category].completions += completions.filter(c => c.courseId === course.id).length;
      return acc;
    }, {})
  });
});

// Start server
app.listen(port, () => {
  console.log(`Training Tracker backend running on port ${port}`);
});
