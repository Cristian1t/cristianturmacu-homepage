import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center gap-4">
      <h1 className="text-5xl">This page doesn’t exist</h1>
      <p>The address may be old or mistyped.</p>
      <p>
        <Link href="/" className="link font-bold">
          Go to the home page
        </Link>
      </p>
    </main>
  )
}
