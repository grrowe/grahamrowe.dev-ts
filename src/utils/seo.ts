export const setPageMeta = (title: string, description: string) => {
  document.title = title;

  const existingDescription = document.querySelector(
    'meta[name="description"]'
  );

  if (existingDescription) {
    existingDescription.setAttribute("content", description);
    return;
  }

  const meta = document.createElement("meta");
  meta.name = "description";
  meta.content = description;
  document.head.appendChild(meta);
};
