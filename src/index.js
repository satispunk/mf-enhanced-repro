// App entry point that uses lib-b (which re-exports from lib-a)
import { createTable, TagAppearance } from 'lib-b';

const table = createTable('compact');
console.log('Table:', table);
console.log('TagAppearance:', TagAppearance);
