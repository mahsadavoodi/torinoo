import AuthProvider from "@/components/partials/provider/AuthProvider";
import Link from "next/link";

function ProfileLayout({ children }) {
  return (
    <AuthProvider>
      <div className="p-10 grid grid-cols-4 gap-6">
        <ul className="border border-slate-200 divide-y rounded-md col-span-1 *:p-2 *:cursor-pointer">
          <li className="hover:bg-green-100">
            <Link href="/profile">پروفایل من</Link>
          </li>
          <li className="hover:bg-green-100">
            <Link href="/profile/my-tours">تور های من</Link>
          </li>
          <li className="hover:bg-green-100">
            <Link href="/profile/transactions">تراکنش ها</Link>
          </li>
        </ul>
        <main className="col-span-3">{children}</main>
      </div>
    </AuthProvider>
  );
}

export default ProfileLayout;
