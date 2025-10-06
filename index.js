const { readFileData, appendFileData } = require('./fileOperations')
        function run() {
    console.log('Initial File Content:\n')
    readFileData()

    setTimeout(() => {
        appendFileData();

        setTimeout(() => {
            console.log('\nUpdated File Content:\n');
            readFileData();
        }, 500)
    }, 500)
}
run()