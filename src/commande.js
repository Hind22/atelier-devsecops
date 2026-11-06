const { envoyerConfirmation } = require('./mailer');

const passerCommande = async (commande) => {
  await envoyerConfirmation(commande);
  return commande;
};

module.exports = { passerCommande };
