export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-coral-50 via-orange-50 to-red-50">
      <div className="absolute top-10 left-10 w-72 h-72 bg-coral-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
