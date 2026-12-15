window.ArlaWhatsApp = (() => {
  const { slugify } = window.ArlaSlug;
  const categoryTags = new Map([
    ['bomba', '#AT4'],
    ['bomba-arla', '#AT4'],
    ['bombas-arla', '#AT4'],
    ['sensor-nox', '#AT5'],
    ['sensores-nox', '#AT5'],
    ['catalisadores', '#AT6'],
    ['dosadores', '#AT7'],
    ['filtros', '#AT8'],
    ['modulos', '#AT9'],
    ['chicotes', '#AT10'],
    ['reservatorios', '#AT11'],
    ['tubulacoes', '#AT12'],
    ['pecas-pneumaticas', '#AT13'],
    ['kits-de-reparo', '#AT14'],
    ['acessorios', '#AT15']
  ]);

  function categoryTag(category) {
    return categoryTags.get(slugify(category));
  }

  function link(message, phone, tag) {
    const number = String(phone || '').replace(/\D/g, '');
    return `https://wa.me/${number}?text=${encodeURIComponent(`${message} ${tag}`)}`;
  }

  return { categoryTag, link };
})();
