const axios = require('axios');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const API_TOKEN = process.env.CLICKUP_API_TOKEN;

const headers = {
  'Authorization': API_TOKEN,
  'Content-Type': 'application/json'
};

async function checkClickUp() {
  try {
    console.log("Fetching ClickUp Teams (Workspaces)...");
    const teamRes = await axios.get('https://api.clickup.com/api/v2/team', { headers });
    const teams = teamRes.data.teams;
    
    console.log(`Found ${teams.length} teams.`);
    const teamId = teams[0].id;
    console.log(`Using Team ID: ${teamId} (${teams[0].name})`);

    console.log("\nFetching Spaces in this Team...");
    const spaceRes = await axios.get(`https://api.clickup.com/api/v2/team/${teamId}/space`, { headers });
    const spaces = spaceRes.data.spaces;
    
    if (spaces.length === 0) {
      console.log("No spaces found.");
      return;
    }

    for (const s of spaces) {
      console.log(`\n========================================`);
      console.log(`Space: ${s.name} (ID: ${s.id})`);
      
      // Fetch Folders
      const folderRes = await axios.get(`https://api.clickup.com/api/v2/space/${s.id}/folder`, { headers });
      for (const f of folderRes.data.folders) {
        console.log(`  📁 Folder: ${f.name} (ID: ${f.id})`);
        for (const l of f.lists) {
          console.log(`    📋 List: ${l.name} (ID: ${l.id})`);
          const taskRes = await axios.get(`https://api.clickup.com/api/v2/list/${l.id}/task`, { headers });
          taskRes.data.tasks.forEach(t => {
            console.log(`      ✅ Task: ${t.name} (Status: ${t.status.status})`);
          });
        }
      }

      // Fetch Folderless Lists
      const listRes = await axios.get(`https://api.clickup.com/api/v2/space/${s.id}/list`, { headers });
      for (const l of listRes.data.lists) {
        console.log(`  📋 Folderless List: ${l.name} (ID: ${l.id})`);
        const taskRes = await axios.get(`https://api.clickup.com/api/v2/list/${l.id}/task`, { headers });
        taskRes.data.tasks.forEach(t => {
          console.log(`    ✅ Task: ${t.name} (Status: ${t.status.status})`);
        });
      }
    }

  } catch (error) {
    if (error.response) {
      console.error("API Error Response:", error.response.data);
    } else {
      console.error("Error:", error.message);
    }
  }
}

checkClickUp();
