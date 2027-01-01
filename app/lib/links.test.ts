import { describe, expect, it } from "vitest";
import { nextPlatform, platforms, profileStorageKey, reorderLinks, validateLink, type Link } from "./links";
const link = (id: string, platform: string, url = ""): Link => ({ id, platform, url });
describe("link validation", () => {
 it("requires a URL", () => expect(validateLink(link("1", "GitHub"))).toBe("Can't be empty"));
 it("accepts the selected platform and its subdomains", () => {
  expect(validateLink(link("1", "GitHub", "https://github.com/user"))).toBeUndefined();
  expect(validateLink(link("2", "YouTube", "https://www.youtube.com/@user"))).toBeUndefined();
 });
 it("rejects a different platform, deceptive domains, and unsafe protocols", () => {
  for (const url of ["https://youtube.com/user", "https://github.com.example.com/user", "javascript:alert(1)", "not a URL"]) expect(validateLink(link("1", "GitHub", url))).toBe("Please check the URL");
 });
 it("rejects unknown platforms", () => expect(validateLink(link("1", "Unknown", "https://example.com"))).toBe("Please check the URL"));
});
describe("platform selection", () => {
 it("starts with GitHub and continues after the last choice", () => { expect(nextPlatform([])).toBe("GitHub"); expect(nextPlatform([link("1", "YouTube")])).toBe("LinkedIn"); });
 it("skips used platforms and wraps around", () => { expect(nextPlatform([link("1", "LinkedIn"), link("2", "GitHub")])).toBe("YouTube"); expect(nextPlatform([link("1", "freeCodeCamp")])).toBe("GitHub"); });
 it("cycles when every platform is in use", () => { const links = Object.keys(platforms).map((name, i) => link(String(i), name)); expect(nextPlatform(links)).toBe("GitHub"); });
});
describe("reordering", () => {
 const links = [link("a", "GitHub"), link("b", "YouTube"), link("c", "LinkedIn")];
 it("moves items in either direction without mutating the original", () => { expect(reorderLinks(links, 0, 2).map(x => x.id)).toEqual(["b", "c", "a"]); expect(reorderLinks(links, 2, 0).map(x => x.id)).toEqual(["c", "a", "b"]); expect(links.map(x => x.id)).toEqual(["a", "b", "c"]); });
 it("ignores invalid indices", () => expect(reorderLinks(links, -1, 1)).toEqual(links));
});
describe("profile storage keys", () => {
 it("separates accounts and guest sessions", () => { expect(profileStorageKey("a@example.com")).not.toBe(profileStorageKey("b@example.com")); expect(profileStorageKey(null, "one")).not.toBe(profileStorageKey(null, "two")); expect(profileStorageKey(null)).not.toBe(profileStorageKey("a@example.com")); });
});
