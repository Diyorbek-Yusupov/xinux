import { redirect, RedirectType } from "next/navigation";

export default function RootPage() {
  return redirect("/uz", RedirectType.replace);
}
