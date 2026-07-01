export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-6 border-t">
      <div className="container px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center">
          <p className="text-sm text-muted-foreground">© {currentYear} Dushyant Kaushik. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
