export function filterProducts(products, { category = "all", query = "" } = {}) {
  const search = query.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch =
      search === "" ||
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });
}