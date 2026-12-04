const app = require('./app');

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Serveur démarré sur http://localhost:3000');
  });
}

module.exports = app;
