import { Suspense } from "react";
import AdminEditorClient from "@/components/admin-editor-client";

export default function AdminEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C87A4B] border-t-transparent" />
        </div>
      }
    >
      <AdminEditorClient />
    </Suspense>
  );
}
