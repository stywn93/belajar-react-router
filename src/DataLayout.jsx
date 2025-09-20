import {Link, NavLink, Outlet} from "react-router";
import "./Data.css";


export default function DataLayout() {
    return (
        <>
            <div>
                <h1>This is Header</h1>
            </div>
            <div>
                <ul>
                    <li><NavLink to="/data/products">Products</NavLink></li>
                    <li><NavLink to="/data/sellers">Sellers</NavLink></li>
                    <li><NavLink to="/data/customers">Customers</NavLink></li>
                    <li><NavLink to="/data/products?category=shoes#top">Products</NavLink></li>
                    <li><NavLink to={{
                        pathname: "/data/products",
                        search: "?category=shoes",
                        hash: "#vanstop"
                    }}>Products</NavLink></li>

                </ul>
            </div>
            <div>
                <Outlet/>
            </div>
            <div>
                <p>
                    This is Footer
                </p>
            </div>
        </>
    )
}