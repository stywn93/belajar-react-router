import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'

import {BrowserRouter, Route, Routes} from "react-router";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Product from "./Product.jsx";
import Customer from "./Customer.jsx";
import Seller from "./Seller.jsx";
import Data from "./Data.jsx";
import DataLayout from "./DataLayout.jsx";
import ProductDetail from "./ProductDetail.jsx";
import Images from "./Images.jsx";
import NotFound from "./NotFound.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/images/*" element={<Images/>}/>
                <Route path="/data" element={<DataLayout/>}>
                    <Route index element={<Data/>}/>
                    <Route path="products" element={<Product/>}/>
                    <Route path="customers" element={<Customer/>}/>
                    <Route path="sellers" element={<Seller/>}/>
                    <Route path="product/:id" element={<ProductDetail/>}/>
                </Route>
                <Route path="/*" element={<NotFound/>}></Route>
            </Routes>
    </BrowserRouter>
</StrictMode>,
)