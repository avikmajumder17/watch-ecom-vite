import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import { Header } from "./components/Layout/Header/Header";
import { Footer } from "./components/Layout/Footer/Footer";

import "./assets/css/print.css";
import "./assets/css/styles-l.css";
import "./assets/css/responsive.css";
import "./index.css";
import "./assets/css/db1a46befb94c2815fc30166a44ea4b5.css";
import "./assets/media/sm/configed_css/settings_default.css";



const Root = () => {
    return (
        <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Watch Ecom Vite Project</title>
                <Meta />
                <Links />
            </head>
            <body>
                <Header />

                <Outlet />

                <Footer />

                <ScrollRestoration />

                <Scripts />
            </body>
        </html>
    )
}

export default Root;