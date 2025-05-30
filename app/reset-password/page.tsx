import { redirect } from "next/navigation"


export default function ResetPasswordRedirect({
  searchParams,
}: {
  searchParams: { token?: string }
}) {
  const token = searchParams.token || ""
  redirect(`/en/reset-password?token=${token}`)
}
