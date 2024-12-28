const mongoose = require('mongoose');

// Import all models
const User = require('./User');
const Job = require('./ Job');
const Application = require('./Application');
const Company = require('./Company');

// You can add associations here if needed (not typical in MongoDB, but good for clarity)

// Example of how you could initialize relationships manually if you needed to:
Job.belongsTo(Company, { foreignKey: 'companyId' }); // Job references Company
Application.belongsTo(User, { foreignKey: 'userId' }); // Application references User
Application.belongsTo(Job, { foreignKey: 'jobId' });   // Application references Job

// Export models for use in other parts of the application
module.exports = {
  User,
  Job,
  Application,
  Company,
};