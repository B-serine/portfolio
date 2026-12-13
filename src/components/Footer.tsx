import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-deep py-6 pb-20 text-center text-sm text-blush/70 sm:pb-6">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
