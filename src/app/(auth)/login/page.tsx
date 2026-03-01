"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAuthStore } from "@/stores/auth-store"
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard"
  const { login } = useAuthStore()
  const [error, setError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormValues) => {
    setError("")

    const success = await login(data.email, data.password)
    if (success) {
      router.push(callbackUrl)
    } else {
      setError("Email atau password salah")
    }
  }

  return (
    <Card className="w-full max-w-md mx-4 shadow-xl border-coral-100">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg overflow-hidden">
            <Image
              src="/logo.png"
              alt="Rafflesia Holistics"
              width={56}
              height={56}
              className="object-contain"
            />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold">
          <span className="text-coral-700">Rafflesia</span>{" "}
          <span className="text-coral-600">Holistics</span>
        </CardTitle>
        <CardDescription>
          Masuk ke panel admin untuk mengelola klinik
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-200">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="nama@email.com"
              className="focus:ring-coral-500 focus:border-coral-500"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Masukkan password"
              className="focus:ring-coral-500 focus:border-coral-500"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-coral-500 to-coral-600 hover:from-coral-600 hover:to-coral-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Memproses...
              </>
            ) : (
              "Masuk"
            )}
          </Button>
          <p className="text-sm text-center text-muted-foreground">
            Belum punya akun?{" "}
            <Link href="/register" className="text-coral-600 hover:underline font-medium">
              Daftar
            </Link>
          </p>
        </CardFooter>
      </form>

      {/* Demo credentials */}
      <div className="px-6 pb-6">
        <div className="rounded-lg bg-coral-50 border border-coral-100 p-4 text-xs">
          <p className="font-semibold text-coral-800 mb-2">Demo Login:</p>
          <div className="space-y-1 text-coral-700">
            <p><strong>Pemilik Klinik:</strong> owner@rafflesia.id</p>
            <p><strong>Praktisi:</strong> terapis@rafflesia.id</p>
            <p><strong>Admin:</strong> admin@klinify.id</p>
            <p className="mt-2 pt-2 border-t border-coral-200"><strong>Password:</strong> password123</p>
          </div>
        </div>
      </div>
    </Card>
  )
}

function LoginFormLoading() {
  return (
    <Card className="w-full max-w-md mx-4 shadow-xl border-coral-100">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg overflow-hidden">
            <Loader2 className="h-8 w-8 animate-spin text-coral-500" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold">
          <span className="text-coral-700">Rafflesia</span>{" "}
          <span className="text-coral-600">Holistics</span>
        </CardTitle>
        <CardDescription>
          Memuat halaman login...
        </CardDescription>
      </CardHeader>
    </Card>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFormLoading />}>
      <LoginForm />
    </Suspense>
  )
}
