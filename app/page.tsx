import Navbar from '@/components/layout/navbar'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="h-dvh flex flex-col items-center justify-center">
          <h1 className="text-center">
            Free sound packs designed for pad controllers
          </h1>
          <div className="flex gap-4">
            <Link href="#">Explore sound packs</Link>
            <Link href="#">Read more</Link>
          </div>
        </section>
      </main>
    </>
  )
}
