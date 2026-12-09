function Badge({ children, type }) {
  const badgeStyle =
    type === "discount"
      ? "bg-red-100 text-red-600"
      : "bg-gray-200 text-gray-600";

  return (
    <span
      className={`inline-block rounded-md px-2 py-1 text-xs font-medium ${badgeStyle}`}
    >
      {children}
    </span>
  );
}

export default Badge;
``;
