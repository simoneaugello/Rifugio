const fs = require('fs');
const path = require('path');
const oldPath = path.join(process.cwd(), 'src', 'app', 'api', 'admin', 'products', ' [id]');
const newPath = path.join(process.cwd(), 'src', 'app', 'api', 'admin', 'products', '[id]');

if (fs.existsSync(oldPath)) {
  fs.renameSync(oldPath, newPath);
  console.log('✅ Renamed " [id]" to "[id]"');
} else {
  console.log('❌ " [id]" folder not found.');
}
