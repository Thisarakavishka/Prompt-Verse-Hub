import Link from "next/link";
import { Flame } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-100 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Flame className="text-orange-500" size={24} />
              <span className="font-bold text-lg text-neutral-900">
                HOTPROMPTS
              </span>
            </Link>
            <p className="text-sm text-neutral-500">
              The open-source gallery for AI art inspiration. Built for
              creators.
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900">Explore</h4>
            <Link
              href="/explore"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Trending
            </Link>
            <Link
              href="/explore"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Newest
            </Link>
            <Link
              href="/explore"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Collections
            </Link>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900">Community</h4>
            <Link
              href="/guides"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Guides
            </Link>
            <Link
              href="/about"
              className="text-sm text-neutral-500 hover:text-black"
            >
              About Us
            </Link>
            <a
              href="mailto:hotprompts@gmail.com"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Contact
            </a>
          </div>

          {/* Links 3 */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900">Legal</h4>
            <Link
              href="#"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-sm text-neutral-500 hover:text-black"
            >
              Terms
            </Link>
          </div>
        </div>

        <div className="border-t border-neutral-100 pt-8 text-center text-sm text-neutral-400">
          © {new Date().getFullYear()} PromptVerse. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
