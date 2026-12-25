// Sets the tab title; the page itself is a client component, which can't export metadata.
export const metadata = {
  title: "Contact",
  description: "Get in touch with Paco Lau: pick a free time on the calendar to book a meeting or photo session, or find an email, LinkedIn, GitHub and résumé.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
