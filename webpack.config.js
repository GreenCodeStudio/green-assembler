const CopyPlugin = require("copy-webpack-plugin");
module.exports = {
    entry: {
        main: './src/index.js'
    },
    plugins: [
        new CopyPlugin({
            patterns: [
                {from: 'src/index.html', to: 'index.html'},
            ],
        }),
    ],
}
