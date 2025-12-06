// Assingment 2
//#region Q1

// const path = require('path');

// function filepath() {
//     console.log(`File: "${__filename}", Dir: "${__dirname}"`);
// }
// console.log(filepath());

//#endregion

//#region Q2

// const path = require('path');

// function FileName(filePath) {
//     return path.basename(filePath);
// }
// console.log('"'+FileName('/user/files/report.pdf')+'"');

//#endregion

//#region Q3

// const path = require('path');

// const buildPath = ({ dir = '', name, ext = '' }) =>
//     path.format({ dir, name, ext });

// console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

//#endregion

//#region  Q4

// const path = require('path');

// function getFileExt(filePath) {
//     return path.extname(filePath);
// }

// console.log(getFileExt('/docs/readme.md'));

//#endregion

//#region Q5

// const path = require("path");

// function parseFile(filePath) {
//     const parse = path.parse(filePath);

//     return {
//         Name: parse.name,
//         Ext: parse.ext
//     };
// }

// console.log(parseFile("/home/app/main.js"));

//#endregion

//#region Q6

// const path = require("path");

// function isAbsolutePath(filePath) {
//     return path.isAbsolute(filePath);
// }

// console.log(isAbsolutePath("/home/user/file.txt"));

//#endregion

//#region Q7

// const path = require("path");

// function joinPathSegments(...segments) {
//     return path.join(...segments);
// }
// console.log(joinPathSegments("src", "components", "App.js"));

//#endregion

//#region Q8
// const path = require("path");

// function resolveToAbsolute(relativePath) {
//     return path.resolve(relativePath);
// }

// console.log(resolveToAbsolute('./main.js'));

//#endregion

//#region Q9
// const path = require("path");

// function joinTwoPaths(path1, path2) {
//     return path.join(path1, path2);
// }
// console.log(joinTwoPaths('/folder1', 'folder2/file.txt'));

//#endregion

//#region Q10

// cant get logic

//#endregion

//#region Q11

// const fs = require("fs");
// const path = require("path");

// function createFolderSync(folderPath) {
//     try {
//         fs.mkdirSync(folderPath);
//         return "Success";
//     } catch (error) {
//         return `Error: ${error.message}`;
//     }
// }

// console.log(createFolderSync('./new-folder'));

//#endregion

//#region Q12

// const EventEmitter = require("events");

// const emitter = new EventEmitter();
// emitter.on('start', () => console.log('Welcome event triggered!'));
// emitter.emit('start');

//#endregion

//#region Q13

// const EventEmitter = require("events");

// const emitter = new EventEmitter();
// emitter.on('login', (username) => {
//     console.log(`User logged in: ${username}`);
// });

// function userLogin(username) {
//     emitter.emit('login', username);
// }

// userLogin('Ahmed');

//#endregion

//#region  Q14
// const fs = require("fs");
// const path = require("path");

// function readFileSyncAndLog(filePath) {
//   try {
//     const resolvedPath = path.resolve(filePath);

//     const content = fs.readFileSync(resolvedPath, "utf8");

//     console.log(`the file content => "${content.trim()}"`);
//   } catch (error) {
//     if (error.code === "ENOENT") {
//       console.error(`Error: File not found at "${filePath}"`);
//       console.log("Creating a sample file for testing...");

//       readFileSyncAndLog(filePath);
//     } else {
//       console.error(`Error: ${error.message}`);
//     }
//   }
// }

// readFileSyncAndLog("./notes.txt");

//#endregion

//#region Q15
// const fs = require("fs").promises;

// async function writeFileAsync(filePath, content) {
//     try {
//         await fs.writeFile(filePath, content);
//         console.log(`Successfully wrote to ${filePath}`);
//     } catch (error) {
//         console.error(`Error writing file: ${error.message}`);
//     }
// }

// writeFileAsync("./async.txt", "Async save");

//#endregion

//#region 16
// const fs = require('fs');
// const path = require('path');

// function checkFileExists(filePath) {
//     try {
//         const resolvedPath = path.resolve(filePath);
        
//         if (!fs.existsSync(resolvedPath)) {
//             return false;
//         }
        
//         const stats = fs.statSync(resolvedPath);
//         return stats.isFile(); 
//     } catch (error) {
//         return false;
//     }
// }

// console.log(checkFileExists("./notes.txt")); 

//#endregion

//#region Q17
// const os = require("os");

// function getPlatformInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }

// console.log(getPlatformInfo());

//#endregion