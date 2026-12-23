export type SceneKey = "home" | "work" | "about" | "lab" | "contact";

/** Sound files. Never hard-code media URLs in components. */
export const media = {
  audio: {
    ambient: "/audio/interstellar_stay.mp3",
  },
};

export function sceneFromPath(pathname: string): SceneKey {
  if (pathname.startsWith("/work")) return "work";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/lab")) return "lab";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}
