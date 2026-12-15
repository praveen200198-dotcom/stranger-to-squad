
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";

export default async function AdminLayout({ children }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("sts_admin_session")?.value;

  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!session || !secret) {
    redirect("/admin-login");
  }

  const [expires, signature] = session.split(".");

  const expectedSignature = createHmac("sha256", secret)
    .update(String(expires))
    .digest("hex");

  const valid =
    /^\d+$/.test(expires || "") &&
    Number(expires) > Date.now() &&
    typeof signature === "string" &&
    signature.length === expectedSignature.length &&
    timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature)
    );

  if (!valid) {
    redirect("/admin-login");
  }

  return <>{children}</>;
}
