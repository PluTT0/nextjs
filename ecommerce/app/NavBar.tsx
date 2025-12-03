import Link from "next/link";

export default function NavBar() {
    return (
        <nav>
            <div className="container flex flex-row justify-around items-center max-w-1440 mx-auto py-4" >
                {/* <div className="logo-wrapper">
                    <h1 className="text-2xl font-bold">E-Commerce</h1>
                </div> */}
                <div className="nav-links ">
                    <ul className="flex flex-row ">
                        <li className="nav-element"><Link href="/">Home</Link><span></span></li>
                        <li className="nav-element"><Link href="/products">Products</Link></li>
                        <li className="nav-element"><Link href="/cart">Cart</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
