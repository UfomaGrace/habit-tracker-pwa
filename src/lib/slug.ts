export default function getHabitSlug(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')                    // Replace all whitespace with hyphen FIRST
    .replace(/[^a-z0-9]+/g, '-')             // THEN remove special characters
    .replace(/-+/g, '-')                     // Collapse multiple hyphens
    .replace(/^-|-$/g, '');                  // Remove leading/trailing hyphens

  return slug;
}