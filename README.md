# LJ Esports Management Hub

A comprehensive management platform for the LJ Esports agency, featuring team management, player profiles, and merchandise integration.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ installed on your machine.
- npm, yarn, or bun package manager.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository_url>
    cd lj_esports_hub
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Environment Setup**:
    - Copy `.env.example` to `.env.local`:
      ```bash
      cp .env.example .env.local
      ```
    - Open `.env.local` and add your specific configuration values (auth secrets, API keys, etc.).

4.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app`: Application routes and pages.
- `src/components`: Reusable UI components.
- `data`: Static JSON data files (e.g., mock products, team info).
- `public`: Static assets (images, fonts).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

[MIT](https://choosealicense.com/licenses/mit/)
