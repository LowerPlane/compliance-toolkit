import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'policy-hub' });
});

// API routes
app.get('/api/policies', (req: Request, res: Response) => {
  // TODO: Implement policy listing
  res.json({
    policies: [
      { id: 1, name: 'Information Security Policy', version: '1.2', status: 'active' },
      { id: 2, name: 'Access Control Policy', version: '1.0', status: 'active' },
      { id: 3, name: 'Data Classification Policy', version: '2.1', status: 'draft' }
    ]
  });
});

app.post('/api/policies', (req: Request, res: Response) => {
  // TODO: Implement policy creation
  res.status(201).json({ message: 'Policy created successfully' });
});

// Start server
app.listen(port, () => {
  console.log(`⚡️ PolicyHub backend running on port ${port}`);
});
