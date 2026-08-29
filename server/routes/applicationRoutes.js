import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET summary stats
router.get('/stats', (req, res) => {
  try {
    const stats = db.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve application stats' });
  }
});

// GET all applications (with search and status filters)
router.get('/', (req, res) => {
  try {
    const { search, status, sortBy, sortOrder } = req.query;
    const applications = db.getAll({ search, status, sortBy, sortOrder });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// GET single application by ID
router.get('/:id', (req, res) => {
  try {
    const app = db.getById(req.params.id);
    if (!app) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(app);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch application details' });
  }
});

// POST create application
router.post('/', (req, res) => {
  try {
    const { company, role, date, location, link, status, notes } = req.body;

    if (!company || !role) {
      return res.status(400).json({ error: 'Company name and Role are required' });
    }

    const newApp = db.create({ company, role, date, location, link, status, notes });
    res.status(201).json(newApp);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// PUT update full application
router.put('/:id', (req, res) => {
  try {
    const updated = db.update(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// PATCH update status only
router.patch('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const updated = db.updateStatus(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update application status' });
  }
});

// DELETE application
router.delete('/:id', (req, res) => {
  try {
    const success = db.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete application' });
  }
});

export default router;
