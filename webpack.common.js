 import path from 'node:path';

 export default {
   entry: {
     app: './src/index.html',
   },
   experiments: {
     html: true,
   },
   output: {
    module: true,
     path: path.resolve(import.meta.dirname, "dist"),
     clean: true,
   },
 };