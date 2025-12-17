

export const Container = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <div
    className="bg-white shadow-xl rounded-xl p-2"
  >
    {children}
  </div>
);