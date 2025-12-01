// app/(main)/layout.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { auth } from "@/auth"; // Import auth

export default async function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch the session on the server
  const session = await auth();

  return (
    <>
      {/* Pass session to Navbar */}
      <Navbar session={session} /> 
      <main className="flex min-h-screen flex-col items-center pt-28">
        {children}
      </main>
      <Footer />
    </>
  );
}