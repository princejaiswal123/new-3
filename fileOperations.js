const fs = require('fs');
   const path = require('path')
     const filePath = path.join(__dirname, 'data.txt')
function readFileData() {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
                     if (err.code === 'ENOENT') {
                console.log('File not found. Creating new file...')
                fs.writeFile(filePath, '', (err) => {
                    if (err) throw err;
                    console.log('(File created. It was empty.)')
                });
            } else {
                console.error('Error reading file:', err)
            }
        } else {
            console.log(data ? data : '(File is empty)');
        }
    })
}
function appendFileData() {
    const newData = 'This is Appended data\n';
    fs.appendFile(filePath, newData, (err) => {
        if (err) {
            console.error('Error appending data:', err)
        } else {
            console.log('\nAppending data...\n')
        }
    })
}
module.exports = {
    readFileData,
    appendFileData
}