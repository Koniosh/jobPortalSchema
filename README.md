# jobPortalSchema
1. Job Portal
◦Recruiter Features:
 •Post job listings.
 •Manage job postings (edit/delete).
◦Job Finder Features:
 •Create and maintain a profile with relevant details (skills, experience, etc.).
 •View job matches based on profile attributes.
 •Apply for suitable jobs.

# MongoDB Schema Overview:

1. Job Portal
   
User Schema (common for recruiters and job seekers):
{
  "name": "String",
  "email": "String",
  "password": "String",
  "role": "String" // 'recruiter' or 'job_seeker'
}

Job Schema:
{
  "title": "String",
  "description": "String",
  "company": "String",
  "location": "String",
  "skillsRequired": ["String"],
  "postedBy": "ObjectId" // Reference to User Schema
}

Application Schema:
{
  "jobId": "ObjectId",
  "userId": "ObjectId",
  "status": "String" // 'applied', 'shortlisted', 'rejected', etc.
}

Company Schema:
{
 name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  location: {
    type: String,
  },
}
