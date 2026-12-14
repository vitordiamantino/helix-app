/** Demo estática: só arquivos *.page.jsx viram rota; as telas existentes continuam sendo componentes. */
module.exports = {
  output: 'export',
  trailingSlash: true,
  pageExtensions: ['page.jsx'],
  reactStrictMode: true,
};
