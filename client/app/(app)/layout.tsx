import BottomNav from "@/components/BottomNav";
import {
  AccountHoldNotice,
  AuthProvider,
} from "@/components/AuthProvider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="mx-auto min-h-screen w-full max-w-md px-4 pb-32 pt-6">
        <AccountHoldNotice />
        {children}
        <BottomNav />
      </div>
    </AuthProvider>
  );
}
