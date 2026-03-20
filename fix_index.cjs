const fs = require('fs');
let content = fs.readFileSync('app/pages/projects/index.vue', 'utf8');
content = content.replace(
    `<p class="text-sm text-zinc-500 mt-2 line-clamp-2 h-10">{{ project.description || 'No description\n                        provided.' }}</p>`,
    `<p class="text-sm text-zinc-500 mt-2 line-clamp-2 h-10">{{ project.description || 'No description provided.' }}</p>`
);
fs.writeFileSync('app/pages/projects/index.vue', content);
