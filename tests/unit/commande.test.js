jest.mock('../../src/mailer', () => ({
  envoyerConfirmation: jest.fn()
}));

const { envoyerConfirmation } = require('../../src/mailer');
const { passerCommande } = require('../../src/commande');

describe('passerCommande()', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('appelle l’envoi de confirmation lorsqu’une commande est passée avec succès', async () => {
    const commande = { id: 1 };
    envoyerConfirmation.mockResolvedValue(undefined);

    await expect(passerCommande(commande)).resolves.toBe(commande);
    expect(envoyerConfirmation).toHaveBeenCalledWith(commande);
  });

  test('propage une erreur lors de l’envoi de l’e-mail', async () => {
    const erreur = new Error('Échec de l’envoi');
    envoyerConfirmation.mockRejectedValue(erreur);

    await expect(passerCommande({ id: 1 })).rejects.toBe(erreur);
  });
});
