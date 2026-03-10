const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Create application
exports.create = async (req, res) => {
  try {
    const { company, role, status, jobUrl, jobDesc } = req.body;
    const application = await prisma.application.create({
      data: { company, role, status, jobUrl, jobDesc, userId: req.userId }
    });
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all applications for logged in user
exports.getAll = async (req, res) => {
  try {
    const applications = await prisma.application.findMany({
      where: { userId: req.userId },
      orderBy: { appliedDate: 'desc' }
    });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get single application
exports.getOne = async (req, res) => {
  try {
    const application = await prisma.application.findFirst({
      where: { id: parseInt(req.params.id), userId: req.userId }
    });
    if (!application) return res.status(404).json({ message: 'Not found' });
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update application
exports.update = async (req, res) => {
  try {
    const { company, role, status, jobUrl, jobDesc } = req.body;
    const application = await prisma.application.updateMany({
      where: { id: parseInt(req.params.id), userId: req.userId },
      data: { company, role, status, jobUrl, jobDesc }
    });
    res.json({ message: 'Updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Delete application
exports.remove = async (req, res) => {
  try {
    await prisma.application.deleteMany({
      where: { id: parseInt(req.params.id), userId: req.userId }
    });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};