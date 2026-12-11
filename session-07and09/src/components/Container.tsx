// session 3
export default function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto container px-6 md:px-20 ${className}`}>
      {children}
    </div>
  );
}
// end of session 3
