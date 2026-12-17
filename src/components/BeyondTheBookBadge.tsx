// Marks resources that are newer additions to the hub and aren't
// mentioned in the book. Set `beyondTheBook: true` in a resource's frontmatter.
export function BeyondTheBookBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-orange/15 px-3 py-1 text-xs font-semibold text-text"
      title="A newer resource that isn't mentioned in the book"
    >
      <span aria-hidden="true" className="text-orange-dark">
        ★
      </span>
      Beyond the Book
    </span>
  );
}
