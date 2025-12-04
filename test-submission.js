const fs = require('fs').promises;

// Test submission data
const testSubmission = {
  id: Date.now(),
  timestamp: new Date().toISOString(),
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+1234567890",
  company: "Test Company",
  message: "This is a test submission to verify the admin dashboard is working correctly."
};

async function addTestSubmission() {
  try {
    // Read existing submissions
    let submissions = [];
    try {
      const data = await fs.readFile('submissions.json', 'utf8');
      submissions = JSON.parse(data);
    } catch (err) {
      console.log("No existing submissions file found, creating new one");
    }
    
    // Add test submission
    submissions.push(testSubmission);
    
    // Save submissions to file
    await fs.writeFile('submissions.json', JSON.stringify(submissions, null, 2));
    
    console.log("Test submission added successfully!");
    console.log("Total submissions:", submissions.length);
  } catch (error) {
    console.error("Error adding test submission:", error);
  }
}

addTestSubmission();