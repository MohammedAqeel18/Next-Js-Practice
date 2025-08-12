import Link from "next/link";

export default function Navbar(){
    return(
        <nav>
        <Link href={"/"}> Home </Link>
        <Link href={"/Users"}> User List </Link>
        <Link href={"/About"}> About us</Link>
        <Link href={"/Contact"}> Contact Us </Link>
        </nav>
    )
}