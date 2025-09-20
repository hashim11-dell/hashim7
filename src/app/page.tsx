// src/app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        Welcome to My Next.js 15 Website
      </h1>

      {/* Image Section */}
      <div className="w-full max-w-md">
        <img
          src="/pic.jpg" // yahan apni image ka naam rakhein (public folder me ho)
          alt="Homepage Picture"
          className="rounded-2xl shadow-lg w-full object-cover"
        />
      </div>

      {/* Description */}
      <p className="mt-6 text-lg text-gray-600 text-center">
        Ye simple homepage Next.js 15 aur Tailwind CSS ka use karke banaya gaya hai.
      </p>
    </main>
  );
}
