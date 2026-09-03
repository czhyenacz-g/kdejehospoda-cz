import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { normalizeOsmElement, normalizeOsmElements, type OverpassElement } from "../lib/places/providers/osm.ts";

describe("normalizeOsmElement — validní vstupy", () => {
  test("node s amenity=pub se namapuje na category 'pub'", () => {
    const element: OverpassElement = { type: "node", id: 1, lat: 50.087, lon: 14.421, tags: { amenity: "pub", name: "U Fleků" } };
    const place = normalizeOsmElement(element);
    assert.ok(place);
    assert.equal(place?.category, "pub");
    assert.equal(place?.name, "U Fleků");
    assert.equal(place?.id, "osm:node/1");
    assert.equal(place?.source, "osm");
  });

  test("amenity=bar -> category 'bar', amenity=biergarten -> 'biergarten'", () => {
    const bar = normalizeOsmElement({ type: "node", id: 2, lat: 50.0, lon: 14.0, tags: { amenity: "bar", name: "Bar" } });
    const biergarten = normalizeOsmElement({ type: "node", id: 3, lat: 50.0, lon: 14.0, tags: { amenity: "biergarten", name: "Zahrádka" } });
    assert.equal(bar?.category, "bar");
    assert.equal(biergarten?.category, "biergarten");
  });

  test("way používá center jako souřadnice (ne lat/lon přímo)", () => {
    const element: OverpassElement = { type: "way", id: 4, center: { lat: 50.1, lon: 14.2 }, tags: { amenity: "pub", name: "Hospoda" } };
    const place = normalizeOsmElement(element);
    assert.equal(place?.latitude, 50.1);
    assert.equal(place?.longitude, 14.2);
    assert.equal(place?.id, "osm:way/4");
  });

  test("adresa se složí z addr:street + addr:housenumber", () => {
    const element: OverpassElement = {
      type: "node",
      id: 5,
      lat: 50.0,
      lon: 14.0,
      tags: { amenity: "pub", name: "Test", "addr:street": "Karlova", "addr:housenumber": "5" },
    };
    const place = normalizeOsmElement(element);
    assert.equal(place?.address, "Karlova 5");
  });

  test("metadata obsahuje jen tagy z whitelisted množiny (cuisine, outdoor_seating, brewery, ...)", () => {
    const element: OverpassElement = {
      type: "node",
      id: 6,
      lat: 50.0,
      lon: 14.0,
      tags: { amenity: "pub", name: "Test", cuisine: "czech", outdoor_seating: "yes", "some:unrelated:tag": "x" },
    };
    const place = normalizeOsmElement(element);
    assert.equal(place?.metadata?.cuisine, "czech");
    assert.equal(place?.metadata?.outdoor_seating, "yes");
    assert.equal(place?.metadata?.["some:unrelated:tag"], undefined);
  });

  test("openingHours/website/phone se přebírají ze surových tagů", () => {
    const element: OverpassElement = {
      type: "node",
      id: 7,
      lat: 50.0,
      lon: 14.0,
      tags: { amenity: "pub", name: "Test", opening_hours: "Mo-Su 11:00-23:00", website: "https://example.cz", phone: "+420123456789" },
    };
    const place = normalizeOsmElement(element);
    assert.equal(place?.openingHours, "Mo-Su 11:00-23:00");
    assert.equal(place?.website, "https://example.cz");
    assert.equal(place?.phone, "+420123456789");
  });
});

describe("normalizeOsmElement — neplatné/nesmyslné položky se zahodí (vrátí null)", () => {
  test("chybějící name", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: 50.0, lon: 14.0, tags: { amenity: "pub" } }), null);
  });

  test("prázdné/whitespace name", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: 50.0, lon: 14.0, tags: { amenity: "pub", name: "   " } }), null);
  });

  test("amenity mimo mapovanou množinu (např. amenity=fast_food)", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: 50.0, lon: 14.0, tags: { amenity: "fast_food", name: "Test" } }), null);
  });

  test("chybějící amenity tag vůbec", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: 50.0, lon: 14.0, tags: { name: "Test" } }), null);
  });

  test("way bez center", () => {
    assert.equal(normalizeOsmElement({ type: "way", id: 1, tags: { amenity: "pub", name: "Test" } }), null);
  });

  test("souřadnice mimo platný rozsah", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: 500, lon: 14.0, tags: { amenity: "pub", name: "Test" } }), null);
  });

  test("nekonečná/NaN souřadnice", () => {
    assert.equal(normalizeOsmElement({ type: "node", id: 1, lat: Number.NaN, lon: 14.0, tags: { amenity: "pub", name: "Test" } }), null);
  });
});

describe("normalizeOsmElements — dávkové zpracování", () => {
  test("neplatné prvky se tiše přeskočí, platné se vrátí", () => {
    const elements: OverpassElement[] = [
      { type: "node", id: 1, lat: 50.0, lon: 14.0, tags: { amenity: "pub", name: "Platná hospoda" } },
      { type: "node", id: 2, lat: 50.0, lon: 14.0, tags: { amenity: "pub" } },
      { type: "node", id: 3, lat: 50.0, lon: 14.0, tags: { amenity: "bar", name: "Platný bar" } },
    ];
    const places = normalizeOsmElements(elements);
    assert.equal(places.length, 2);
    assert.deepEqual(places.map((p) => p.name).sort(), ["Platná hospoda", "Platný bar"]);
  });
});
