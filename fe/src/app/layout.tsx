import './globals.css';

<<<<<<< HEAD
export const metadata: Metadata = {
  title: "LearnHub",
  description: "LearnHub Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8F9FA] text-gray-900 min-h-screen">{children}</body>
    </html>
  );
}
=======
export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="vi" suppressHydrationWarning>
        <head>
            <link
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
                rel="stylesheet"
            />
        </head>
        <body>
        <script dangerouslySetInnerHTML={{
            __html: `
                    try {
                        const match = document.cookie.match(/(^| )theme=([^;]+)/);
                        if (match && match[2] === 'dark') {
                            document.documentElement.classList.add('dark');
                        }
                    } catch(e) {}
                `
        }}/>
        {children}
        </body>
        </html>
    );
}
>>>>>>> 2136b242d250185395569f9cde22b67e5a8e8c40
