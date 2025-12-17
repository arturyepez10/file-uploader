

export const Container = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <div
    className="bg-white shadow-xl rounded-xl px-4 pb-8 w-175"
  >
    {children}
  </div>
);