# 🚀 Portfolio Frontend

The public site at [nagarjun-avala.vercel.app](https://nagarjun-avala.vercel.app), built with Next.js, TypeScript and Tailwind CSS. All content comes from the portfolio API and is edited in a separate private admin.

## Where things are

```bash
app/               # Pages (App Router), metadata, sitemap and share image
components/        # Sections of the pages
components/site/   # Navigation, footer and shared building blocks
lib/               # Loading content, SEO, timeline and helpers
app/globals.css    # Design tokens and the ui- classes
```

Colours are tokens in `app/globals.css`: change them there, not in components.

## 🚦 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **pnpm**
- **Backend Server**: This frontend requires the portfolio server to be running. See the [Server REPO](.https://github.com/nagarjun-avala/web-portfolio-server) for setup instructions.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/nagarjun-avala/nagarjun_avala.git
    cd nagarjun_avala
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    Create a `.env.local` file in the root directory:
    ```env
    NEXT_PUBLIC_API_URL="http://localhost:5000/api"
    NEXT_PUBLIC_SITE_URL="http://localhost:3000"
    ```
    *Note: Ensure this points to your running backend server.* On Vercel, set
    `NEXT_PUBLIC_API_URL` to the backend's full `https://…/api` URL and
    `NEXT_PUBLIC_SITE_URL` to the site's own URL. All content comes from the
    API: if it can't be reached, already-rendered pages keep their last
    version and new pages show an error, never sample content.

### Running the Application

-   **Development Mode**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

-   **Production Build**:
    ```bash
    npm run build
    npm start
    ```

-   **Linting**:
    ```bash
    npm run lint
    ```

## 🏷️ Versions

Version numbers and what changed in each release are in [CHANGELOG.md](CHANGELOG.md), which also says when to raise the version.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
