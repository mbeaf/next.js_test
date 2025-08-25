import { auth } from "@/auth";
import { SingOut } from "./signOut";
import { SignIn } from "./SignIn";

export default async function UserAuth() {
  const session = await auth();

  return <>{session ? <SingOut user={session?.user} /> : <SignIn />}</>;
}
