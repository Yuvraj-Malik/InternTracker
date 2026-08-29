import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'db.json');

// Ensure db.json exists
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading database file:', error);
    return [];
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to database file:', error);
  }
}

export const db = {
  getAll: (query = {}) => {
    let applications = readDB();
    const { search, status, sortBy = 'date', sortOrder = 'desc' } = query;

    // Filter by Search (Company or Role)
    if (search) {
      const term = search.toLowerCase().trim();
      applications = applications.filter(
        (app) =>
          app.company.toLowerCase().includes(term) ||
          app.role.toLowerCase().includes(term) ||
          (app.location && app.location.toLowerCase().includes(term))
      );
    }

    // Filter by Status
    if (status && status !== 'All') {
      applications = applications.filter(
        (app) => app.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Sorting
    applications.sort((a, b) => {
      let fieldA = a[sortBy] || '';
      let fieldB = b[sortBy] || '';

      if (typeof fieldA === 'string') fieldA = fieldA.toLowerCase();
      if (typeof fieldB === 'string') fieldB = fieldB.toLowerCase();

      if (fieldA < fieldB) return sortOrder === 'asc' ? -1 : 1;
      if (fieldA > fieldB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return applications;
  },

  getById: (id) => {
    const applications = readDB();
    return applications.find((app) => app.id === Number(id)) || null;
  },

  create: (data) => {
    const applications = readDB();
    const newId = applications.length > 0 ? Math.max(...applications.map((a) => a.id)) + 1 : 1;

    const newApp = {
      id: newId,
      company: data.company?.trim() || '',
      role: data.role?.trim() || '',
      date: data.date || new Date().toISOString().split('T')[0],
      location: data.location?.trim() || 'N/A',
      link: data.link?.trim() || '',
      status: data.status || 'Applied',
      notes: data.notes?.trim() || '',
      createdAt: new Date().toISOString(),
    };

    applications.unshift(newApp);
    writeDB(applications);
    return newApp;
  },

  update: (id, data) => {
    const applications = readDB();
    const index = applications.findIndex((app) => app.id === Number(id));

    if (index === -1) return null;

    const updatedApp = {
      ...applications[index],
      company: data.company !== undefined ? data.company.trim() : applications[index].company,
      role: data.role !== undefined ? data.role.trim() : applications[index].role,
      date: data.date !== undefined ? data.date : applications[index].date,
      location: data.location !== undefined ? data.location.trim() : applications[index].location,
      link: data.link !== undefined ? data.link.trim() : applications[index].link,
      status: data.status !== undefined ? data.status : applications[index].status,
      notes: data.notes !== undefined ? data.notes.trim() : applications[index].notes,
      updatedAt: new Date().toISOString(),
    };

    applications[index] = updatedApp;
    writeDB(applications);
    return updatedApp;
  },

  updateStatus: (id, status) => {
    const applications = readDB();
    const index = applications.findIndex((app) => app.id === Number(id));

    if (index === -1) return null;

    applications[index].status = status;
    applications[index].updatedAt = new Date().toISOString();

    writeDB(applications);
    return applications[index];
  },

  delete: (id) => {
    const applications = readDB();
    const index = applications.findIndex((app) => app.id === Number(id));

    if (index === -1) return false;

    applications.splice(index, 1);
    writeDB(applications);
    return true;
  },

  getStats: () => {
    const applications = readDB();
    const stats = {
      total: applications.length,
      applied: 0,
      shortlisted: 0,
      interview: 0,
      selected: 0,
      rejected: 0,
    };

    applications.forEach((app) => {
      const statusKey = app.status.toLowerCase();
      if (stats.hasOwnProperty(statusKey)) {
        stats[statusKey]++;
      }
    });

    return stats;
  },
};
