import Link from "next/link";
import Image from "next/image";
import { getSession } from "@/lib/auth";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const session = await getSession();
  const account = session?.user ? (session.user.role === "ADMIN" ? "/admin" : "/account") : "/login";
  return <HeaderClient account={account} isLoggedIn={Boolean(session?.user)} />;
}
