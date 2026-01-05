const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,

  pluginOptions: {
    vuetify: {
			// https://github.com/vuetifyjs/vuetify-loader/tree/next/packages/vuetify-loader
		}
  },
  pages: {
    index: {
      entry: 'src/main.js',
      title: 'Study Buddy',
    },
  },
  chainWebpack: config => {
    config.plugin('copy').tap(options => {
      // Fix for "Multiple assets emit different content" error
      // caused by parentheses in project path breaking the default ignore pattern
      const pattern = options[0].patterns[0]
      if (pattern.globOptions && pattern.globOptions.ignore) {
        pattern.globOptions.ignore.push('**/index.html')
      }
      return options
    })
  }
})
