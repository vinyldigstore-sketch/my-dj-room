const test = require("node:test");
const assert = require("node:assert/strict");
const {
  appendMissingArtistOptions,
  readSelectedArtists,
  setArtistSelected,
  uniqueArtistNames,
} = require("../favorite-artist-selection.js");

function selectedOptions(names) {
  return { selectedOptions: names.map((value) => ({ value })) };
}

test("selecting one artist produces one selected entry and count", () => {
  const selected = setArtistSelected(new Set(), "Prince", true);

  assert.deepEqual([...selected], ["Prince"]);
  assert.deepEqual(readSelectedArtists(selectedOptions([...selected])), ["Prince"]);
  assert.equal(readSelectedArtists(selectedOptions([...selected])).length, 1);
});

test("selecting distinct artists keeps each exactly once", () => {
  let selected = new Set();
  selected = setArtistSelected(selected, "Prince", true);
  selected = setArtistSelected(selected, "Minnie Riperton", true);

  assert.deepEqual([...selected], ["Prince", "Minnie Riperton"]);
  assert.equal(readSelectedArtists(selectedOptions([...selected])).length, 2);
});

test("repeated selection/change events and duplicate options do not duplicate an artist", () => {
  let selected = new Set();
  selected = setArtistSelected(selected, "Prince", true);
  selected = setArtistSelected(selected, "Prince", true);
  selected = setArtistSelected(selected, " prince ", true);

  assert.deepEqual([...selected], ["prince"]);
  assert.deepEqual(
    readSelectedArtists(selectedOptions(["Prince", "Prince", " prince "])),
    ["Prince"],
  );
  assert.deepEqual(uniqueArtistNames(["Prince", "Prince", " prince "]), ["Prince"]);
});

test("deselecting an artist removes it without affecting other selections", () => {
  let selected = new Set();
  selected = setArtistSelected(selected, "Prince", true);
  selected = setArtistSelected(selected, "Minnie Riperton", true);
  selected = setArtistSelected(selected, "Prince", false);

  assert.deepEqual([...selected], ["Minnie Riperton"]);
});

test("repeated legacy saved artists add only one fallback option", () => {
  const select = {
    options: [],
    appendChild(option) {
      this.options.push(option);
    },
  };
  const originalDocument = global.document;
  global.document = {
    createElement() {
      return { value: "", textContent: "" };
    },
  };

  try {
    appendMissingArtistOptions(select, ["Prince", "Prince", " prince "], " (saved)");
    assert.equal(select.options.length, 1);
    assert.equal(select.options[0].value, "Prince");
    assert.equal(select.options[0].textContent, "Prince (saved)");
  } finally {
    if (originalDocument === undefined) delete global.document;
    else global.document = originalDocument;
  }
});
