import "./Header.css"

export default function Header() {
    return (
        <>
            <header class="main-header-desktop">
                <nav>
                    <a href="/" class="inika-regular txt-2 nav-btn active">Home</a>
                    <a href="/how_it_works" class="inika-regular txt-2 nav-btn ">How it works</a>
                    <a href="https://livedemo.posperity.co.uk/" target="_blank" rel="noopener noreferrer" class="inika-regular txt-2 nav-btn ">Demo</a>
                    <a href="/features" class="inika-regular txt-2 nav-btn ">Features</a>

                    <div class="nav-action-btns">

                        <a href="/pricing" class="inika-bold highlighted-btn txt-2">Pricing</a>
                        <a href="/auth" class="inika-regular txt-1 login nav-btn nav-logout">Login</a>
                    </div>
                </nav>
            </header>
        </>
    )
}