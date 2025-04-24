export function load() {
  const images = import.meta.glob("./images/*.{png,svg}", {
    eager: true,
    import: "default",
    query: {
      enhanced: true,
    },
  });
  return { images: Object.values(images) };
}
