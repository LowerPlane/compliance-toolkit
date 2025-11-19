import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3002;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Mock data
const frameworks = [
  { id: 1, name: 'SOC2', version: '2017', description: 'Service Organization Control 2', controlCount: 64 },
  { id: 2, name: 'ISO27001', version: '2022', description: 'Information Security Management', controlCount: 93 },
  { id: 3, name: 'GDPR', version: '2018', description: 'General Data Protection Regulation', controlCount: 99 },
  { id: 4, name: 'HIPAA', version: '2013', description: 'Health Insurance Portability and Accountability Act', controlCount: 75 },
  { id: 5, name: 'PCI-DSS', version: '4.0', description: 'Payment Card Industry Data Security Standard', controlCount: 78 },
  { id: 6, name: 'NIST CSF', version: '2.0', description: 'NIST Cybersecurity Framework', controlCount: 108 }
];

const controls = [
  { id: 1, frameworkId: 1, code: 'CC1.1', name: 'Control Environment', category: 'Common Criteria', description: 'COSO principle 1: The entity demonstrates a commitment to integrity and ethical values' },
  { id: 2, frameworkId: 1, code: 'CC1.2', name: 'Board Oversight', category: 'Common Criteria', description: 'COSO principle 2: The board of directors demonstrates independence from management' },
  { id: 3, frameworkId: 1, code: 'CC6.1', name: 'Logical Access', category: 'Common Criteria', description: 'Logical access security software, infrastructure, and architectures' },
  { id: 4, frameworkId: 2, code: 'A.5.1', name: 'Information Security Policies', category: 'Organizational Controls', description: 'Policies for information security shall be defined' },
  { id: 5, frameworkId: 2, code: 'A.6.1', name: 'Screening', category: 'People Controls', description: 'Background verification checks on candidates for employment' },
  { id: 6, frameworkId: 2, code: 'A.8.1', name: 'User Endpoint Devices', category: 'Technological Controls', description: 'Information stored on, processed by or accessible via user endpoint devices' },
  { id: 7, frameworkId: 3, code: 'Art.5', name: 'Principles', category: 'General Provisions', description: 'Principles relating to processing of personal data' },
  { id: 8, frameworkId: 3, code: 'Art.6', name: 'Lawfulness', category: 'General Provisions', description: 'Lawfulness of processing' },
  { id: 9, frameworkId: 3, code: 'Art.32', name: 'Security', category: 'Security', description: 'Security of processing' },
  { id: 10, frameworkId: 4, code: '164.308', name: 'Administrative Safeguards', category: 'Security Rule', description: 'Administrative safeguards' },
  { id: 11, frameworkId: 5, code: '1.1', name: 'Network Security Controls', category: 'Build and Maintain', description: 'Install and maintain network security controls' },
  { id: 12, frameworkId: 6, code: 'ID.AM', name: 'Asset Management', category: 'Identify', description: 'Asset Management' }
];

const mappings = [
  { id: 1, sourceControlId: 1, targetControlId: 4, confidence: 0.85, notes: 'Both address organizational commitment to security', createdAt: '2024-01-15T10:30:00Z', createdBy: 'admin' },
  { id: 2, sourceControlId: 3, targetControlId: 6, confidence: 0.92, notes: 'Logical access controls mapping', createdAt: '2024-01-16T14:20:00Z', createdBy: 'admin' },
  { id: 3, sourceControlId: 4, targetControlId: 7, confidence: 0.78, notes: 'Policy requirements alignment', createdAt: '2024-01-17T09:15:00Z', createdBy: 'analyst1' },
  { id: 4, sourceControlId: 9, targetControlId: 10, confidence: 0.88, notes: 'Security safeguards alignment', createdAt: '2024-01-18T11:45:00Z', createdBy: 'analyst1' },
  { id: 5, sourceControlId: 11, targetControlId: 3, confidence: 0.90, notes: 'Network security controls', createdAt: '2024-01-19T16:00:00Z', createdBy: 'admin' }
];

let nextMappingId = 6;

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'framework-mapper' });
});

// GET /api/frameworks - List all compliance frameworks
app.get('/api/frameworks', (req: Request, res: Response) => {
  const { search, sortBy } = req.query;

  let result = [...frameworks];

  if (search) {
    const searchLower = (search as string).toLowerCase();
    result = result.filter(f =>
      f.name.toLowerCase().includes(searchLower) ||
      f.description.toLowerCase().includes(searchLower)
    );
  }

  if (sortBy === 'name') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'controlCount') {
    result.sort((a, b) => b.controlCount - a.controlCount);
  }

  res.json({
    frameworks: result,
    total: result.length
  });
});

// GET /api/controls - List all controls
app.get('/api/controls', (req: Request, res: Response) => {
  const { frameworkId, category, search } = req.query;

  let result = [...controls];

  if (frameworkId) {
    result = result.filter(c => c.frameworkId === parseInt(frameworkId as string));
  }

  if (category) {
    result = result.filter(c => c.category === category);
  }

  if (search) {
    const searchLower = (search as string).toLowerCase();
    result = result.filter(c =>
      c.name.toLowerCase().includes(searchLower) ||
      c.code.toLowerCase().includes(searchLower) ||
      c.description.toLowerCase().includes(searchLower)
    );
  }

  // Enrich with framework name
  const enrichedResult = result.map(control => {
    const framework = frameworks.find(f => f.id === control.frameworkId);
    return {
      ...control,
      frameworkName: framework?.name || 'Unknown'
    };
  });

  res.json({
    controls: enrichedResult,
    total: enrichedResult.length
  });
});

// GET /api/mappings - Get control mappings
app.get('/api/mappings', (req: Request, res: Response) => {
  const { sourceFrameworkId, targetFrameworkId, minConfidence } = req.query;

  let result = [...mappings];

  if (sourceFrameworkId) {
    const sourceControls = controls
      .filter(c => c.frameworkId === parseInt(sourceFrameworkId as string))
      .map(c => c.id);
    result = result.filter(m => sourceControls.includes(m.sourceControlId));
  }

  if (targetFrameworkId) {
    const targetControls = controls
      .filter(c => c.frameworkId === parseInt(targetFrameworkId as string))
      .map(c => c.id);
    result = result.filter(m => targetControls.includes(m.targetControlId));
  }

  if (minConfidence) {
    result = result.filter(m => m.confidence >= parseFloat(minConfidence as string));
  }

  // Enrich mappings with control details
  const enrichedMappings = result.map(mapping => {
    const sourceControl = controls.find(c => c.id === mapping.sourceControlId);
    const targetControl = controls.find(c => c.id === mapping.targetControlId);
    const sourceFramework = sourceControl ? frameworks.find(f => f.id === sourceControl.frameworkId) : null;
    const targetFramework = targetControl ? frameworks.find(f => f.id === targetControl.frameworkId) : null;

    return {
      ...mapping,
      sourceControl: sourceControl ? {
        code: sourceControl.code,
        name: sourceControl.name,
        framework: sourceFramework?.name
      } : null,
      targetControl: targetControl ? {
        code: targetControl.code,
        name: targetControl.name,
        framework: targetFramework?.name
      } : null
    };
  });

  res.json({
    mappings: enrichedMappings,
    total: enrichedMappings.length
  });
});

// POST /api/mappings - Create a new mapping
app.post('/api/mappings', (req: Request, res: Response) => {
  const { sourceControlId, targetControlId, confidence, notes, createdBy } = req.body;

  // Validation
  if (!sourceControlId || !targetControlId) {
    return res.status(400).json({ error: 'sourceControlId and targetControlId are required' });
  }

  const sourceControl = controls.find(c => c.id === sourceControlId);
  const targetControl = controls.find(c => c.id === targetControlId);

  if (!sourceControl) {
    return res.status(404).json({ error: 'Source control not found' });
  }

  if (!targetControl) {
    return res.status(404).json({ error: 'Target control not found' });
  }

  // Check for duplicate mapping
  const existingMapping = mappings.find(
    m => m.sourceControlId === sourceControlId && m.targetControlId === targetControlId
  );

  if (existingMapping) {
    return res.status(409).json({ error: 'Mapping already exists', existingMappingId: existingMapping.id });
  }

  const newMapping = {
    id: nextMappingId++,
    sourceControlId,
    targetControlId,
    confidence: confidence || 0.5,
    notes: notes || '',
    createdAt: new Date().toISOString(),
    createdBy: createdBy || 'anonymous'
  };

  mappings.push(newMapping);

  const sourceFramework = frameworks.find(f => f.id === sourceControl.frameworkId);
  const targetFramework = frameworks.find(f => f.id === targetControl.frameworkId);

  res.status(201).json({
    message: 'Mapping created successfully',
    mapping: {
      ...newMapping,
      sourceControl: {
        code: sourceControl.code,
        name: sourceControl.name,
        framework: sourceFramework?.name
      },
      targetControl: {
        code: targetControl.code,
        name: targetControl.name,
        framework: targetFramework?.name
      }
    }
  });
});

// GET /api/mappings/:id - Get specific mapping
app.get('/api/mappings/:id', (req: Request, res: Response) => {
  const mappingId = parseInt(req.params.id);
  const mapping = mappings.find(m => m.id === mappingId);

  if (!mapping) {
    return res.status(404).json({ error: 'Mapping not found' });
  }

  const sourceControl = controls.find(c => c.id === mapping.sourceControlId);
  const targetControl = controls.find(c => c.id === mapping.targetControlId);
  const sourceFramework = sourceControl ? frameworks.find(f => f.id === sourceControl.frameworkId) : null;
  const targetFramework = targetControl ? frameworks.find(f => f.id === targetControl.frameworkId) : null;

  res.json({
    ...mapping,
    sourceControl: sourceControl ? {
      ...sourceControl,
      framework: sourceFramework
    } : null,
    targetControl: targetControl ? {
      ...targetControl,
      framework: targetFramework
    } : null
  });
});

// Start server
app.listen(port, () => {
  console.log(`Framework Mapper backend running on port ${port}`);
});
