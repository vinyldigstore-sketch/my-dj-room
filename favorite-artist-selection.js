(function attachFavoriteArtistSelection(root, factory) {
  const selection = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = selection;
  } else {
    root.FavoriteArtistSelection = selection;
  }
})(typeof globalThis === "object" ? globalThis : window, function createFavoriteArtistSelection() {
  function normalizeArtistName(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function uniqueArtistNames(values) {
    const seen = new Set();
    const unique = [];

    for (const value of values || []) {
      const name = String(value ?? "").trim();
      const key = normalizeArtistName(name);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      unique.push(name);
    }

    return unique;
  }

  function readSelectedArtists(select) {
    return uniqueArtistNames(
      Array.from(select?.selectedOptions || []).map((option) => option.value),
    );
  }

  function setArtistSelected(currentSelection, name, isSelected) {
    const key = normalizeArtistName(name);
    if (!key) return new Set(uniqueArtistNames(currentSelection));

    const next = uniqueArtistNames(currentSelection).filter(
      (currentName) => normalizeArtistName(currentName) !== key,
    );
    if (isSelected) next.push(String(name).trim());
    return new Set(uniqueArtistNames(next));
  }

  function applySelectedArtists(select, selectedNames) {
    const selectedKeys = new Set(
      uniqueArtistNames(selectedNames).map(normalizeArtistName),
    );
    Array.from(select?.options || []).forEach((option) => {
      option.selected = selectedKeys.has(normalizeArtistName(option.value));
    });
  }

  function appendMissingArtistOptions(select, artistNames, suffix = "") {
    if (!select) return;

    const existingKeys = new Set(
      Array.from(select.options || []).map((option) => normalizeArtistName(option.value)),
    );
    uniqueArtistNames(artistNames).forEach((name) => {
      const key = normalizeArtistName(name);
      if (existingKeys.has(key)) return;

      const option = document.createElement("option");
      option.value = name;
      option.textContent = name + suffix;
      select.appendChild(option);
      existingKeys.add(key);
    });
  }

  return {
    normalizeArtistName,
    uniqueArtistNames,
    readSelectedArtists,
    setArtistSelected,
    applySelectedArtists,
    appendMissingArtistOptions,
  };
});
