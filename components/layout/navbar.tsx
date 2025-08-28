import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full py-6">
      <nav className="container flex justify-between items-center">
        <Image
          src="/16pads-header-logo.svg"
          alt="16pads"
          width={80}
          height={14}
        />

        <ul className="flex gap-10">
          <li>
            <Link className="text-link" href="#">
              Collection
            </Link>
          </li>
          <li>
            <Link className="text-link" href="#">
              About
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
