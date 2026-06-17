import './globals.css';

export const metadata = {
  title: 'DevOpsForge — Cloud Infrastructure & DevOps Agency',
  description: 'We help startups and enterprises build reliable cloud infrastructure using AWS, DevOps automation, CI/CD pipelines, Docker, Kubernetes, monitoring, and security best practices. Book a free consultation today.',
  keywords: 'AWS, DevOps, Cloud Infrastructure, Docker, Kubernetes, CI/CD, Cloud Security, Terraform, DevOps Agency',
  openGraph: {
    title: 'DevOpsForge — Cloud Infrastructure & DevOps Agency',
    description: 'Secure. Automate. Scale. Premium cloud infrastructure services for startups and enterprises.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#050814" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
