/** The Studio owns its own full-screen chrome, so it opts out of the site shell. */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <div style={{ height: '100dvh' }}>{children}</div>
}
