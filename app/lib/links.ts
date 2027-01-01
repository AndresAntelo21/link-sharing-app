export type Link = { id: string; platform: string; url: string };
export type Profile = { first: string; last: string; email: string; image: string };
export const platforms: Record<string, { color: string; domain: string; icon: string }> = {
  GitHub: { color: "#1a1a1a", domain: "github.com", icon: "github" }, YouTube: { color: "#ee3939", domain: "youtube.com", icon: "youtube" }, LinkedIn: { color: "#2d68ff", domain: "linkedin.com", icon: "linkedin" }, "Frontend Mentor": { color: "#fff", domain: "frontendmentor.io", icon: "frontend-mentor" }, Twitter: { color: "#43b7e9", domain: "twitter.com", icon: "twitter" }, Facebook: { color: "#2442ac", domain: "facebook.com", icon: "facebook" }, Twitch: { color: "#ee3fc8", domain: "twitch.tv", icon: "twitch" }, GitLab: { color: "#eb4925", domain: "gitlab.com", icon: "gitlab" }, CodePen: { color: "#1a1a1a", domain: "codepen.io", icon: "codepen" }, "Stack Overflow": { color: "#ec7100", domain: "stackoverflow.com", icon: "stack-overflow" }, Hashnode: { color: "#0330d1", domain: "hashnode.com", icon: "hashnode" }, "Dev.to": { color: "#333", domain: "dev.to", icon: "devto" }, Codewars: { color: "#8a1a50", domain: "codewars.com", icon: "codewars" }, freeCodeCamp: { color: "#302267", domain: "freecodecamp.org", icon: "freecodecamp" }
};

export function validateLink(link: Link): string | undefined {
 try {
  const url = new URL(link.url);
  const domain = platforms[link.platform]?.domain;
  if (!domain || !/^https?:$/.test(url.protocol) || !(url.hostname === domain || url.hostname.endsWith(`.${domain}`))) return "Please check the URL";
 } catch { return link.url ? "Please check the URL" : "Can't be empty"; }
}
export function nextPlatform(links: Link[]): string {
 const names = Object.keys(platforms);
 const start = (names.indexOf(links[links.length - 1]?.platform) + 1) % names.length;
 const ordered = [...names.slice(start), ...names.slice(0, start)];
 return ordered.find(name => !links.some(link => link.platform === name)) ?? ordered[0];
}
export function reorderLinks(links: Link[], from: number, to: number): Link[] {
 if (from < 0 || to < 0 || from >= links.length || to >= links.length || from === to) return links;
 const result = [...links]; const [item] = result.splice(from, 1); result.splice(to, 0, item); return result;
}
export function profileStorageKey(email: string | null, guestSession = "initial"): string {
 return email ? `devlinks-data:account:${encodeURIComponent(email)}` : `devlinks-data:guest:${guestSession}`;
}
