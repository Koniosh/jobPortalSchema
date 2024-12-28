const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  type: {
    type: String, // 'full-time', 'part-time', 'remote', etc.
  },
  location: {
    type: String,
  },
  salary: {
    type: String,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
});

const Job = mongoose.model('Job', jobSchema);

module.exports = Job;