const { total } = require('../../src/panier');
describe('total()', () => {
  test('calcule le total du panier', () => {
    // Arrange
    const items = [{ prix: 10, qte: 2 }, { prix: 5, qte: 1 }];
    // Act
    const resultat = total(items);
    // Assert
    expect(resultat).toBe(25);
  });

  test('retourne 0 pour un panier vide', () => {
    expect(total([])).toBe(0);
  });

  test('calcule le total de plusieurs articles avec différentes quantités', () => {
    const items = [
      { prix: 8, qte: 3 },
      { prix: 4, qte: 2 },
      { prix: 1.5, qte: 4 }
    ];

    expect(total(items)).toBe(38);
  });

  test('lance une erreur lorsqu’un article possède un prix négatif', () => {
    expect(() => total([{ prix: -10, qte: 1 }])).toThrow();
  });
});
