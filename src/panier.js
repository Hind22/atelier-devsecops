const total = (items) => {
  if (items.some((item) => item.prix < 0)) {
    throw new Error("Prix négatif interdit");
  }

  return items.reduce((s, i) => s + i.prix * i.qte, 0);
};
module.exports = { total };
