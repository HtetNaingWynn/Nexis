import { LoginForm } from "./login-form";

interface Props {
  searchParams: Promise<{ redirect?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const redirectParam = params.redirect || "/";
  const redirectTo =
    redirectParam.startsWith("/") && !redirectParam.startsWith("//") ? redirectParam : "/";

  return <LoginForm redirectTo={redirectTo} />;
}
