const fs = require('fs');

const path = 'app/pages/settings.vue';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
    `<button \n                                @click="themeStore.toggleTheme"\n                                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-zinc-900"\n                                :class="themeStore.isDark ? 'bg-accent-primary' : 'bg-zinc-700'"\n                            >\n                                <span \n                                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"\n                                    :class="themeStore.isDark ? 'translate-x-6' : 'translate-x-1'"\n                                />\n                            </button>`,
    `<button \n                                @click="themeStore.toggleTheme"\n                                role="switch"\n                                :aria-checked="themeStore.isDark"\n                                aria-label="Toggle Dark Mode"\n                                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-zinc-900"\n                                :class="themeStore.isDark ? 'bg-accent-primary' : 'bg-zinc-700'"\n                            >\n                                <span \n                                    aria-hidden="true"\n                                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"\n                                    :class="themeStore.isDark ? 'translate-x-6' : 'translate-x-1'"\n                                />\n                            </button>`
);

content = content.replace(
    `<button class="relative inline-flex h-6 w-11 items-center rounded-full bg-accent-primary transition-colors">\n                                <span class="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white transition-transform" />\n                            </button>`,
    `<button role="switch" aria-checked="true" aria-label="Toggle Notifications" class="relative inline-flex h-6 w-11 items-center rounded-full bg-accent-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900">\n                                <span aria-hidden="true" class="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white transition-transform" />\n                            </button>`
);

fs.writeFileSync(path, content);
console.log('Done');
