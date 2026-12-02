import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-lightblue px-4 py-2 text-center text-xs font-bold uppercase text-primary-blue">
      <Link href="/collections/all" className="hover:underline">Shop Nordic skincare</Link>
    </div>
  );
}
