import NavHeader from "@/components/ui/nav-header"

export default function NavBar({ ready }: { ready: boolean }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-[46] w-full isolate pointer-events-none pt-2.5 sm:pt-3.5">
      <div className="mx-auto w-[92%] max-w-[1700px] flex justify-center">
        <NavHeader ready={ready} />
      </div>
    </header>
  )
}
