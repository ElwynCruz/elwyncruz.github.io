/** @type {import('webpack').LoaderDefinitionFunction} */
module.exports = function mdRawLoader(source) {
  return `export default ${JSON.stringify(source)}`;
};
