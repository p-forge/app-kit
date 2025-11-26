import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="container mx-auto flex flex-col items-center gap-8 px-4 py-24 text-center md:py-32">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Build Your SaaS App{" "}
            <span className="text-accent">10x Faster</span>
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            A production-ready Next.js boilerplate with authentication,
            payments, AI, and everything you need to launch your app.
          </p>
        </div>

        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/login">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/pricing">View Pricing</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold">Everything You Need</h2>
            <p className="mt-4 text-muted-foreground">
              Built with modern technologies and best practices
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>🔐 Authentication</CardTitle>
                <CardDescription>Powered by Supabase</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Magic link authentication, secure sessions, and user
                  management out of the box.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>💳 Payments</CardTitle>
                <CardDescription>Stripe Integration</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Subscriptions, one-time payments, and customer portal ready to
                  go.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🤖 AI Ready</CardTitle>
                <CardDescription>Vercel AI SDK</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Chat interface with streaming, function calling, and OpenAI
                  integration.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🎨 Beautiful UI</CardTitle>
                <CardDescription>shadcn/ui + Tailwind</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Minimal design inspired by Attio, with dark mode and
                  responsive layouts.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>📱 Mobile First</CardTitle>
                <CardDescription>Airbnb-inspired UX</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Touch-friendly UI, 40px+ hit targets, and optimized for mobile
                  devices.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>⚡ Production Ready</CardTitle>
                <CardDescription>Best Practices</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  TypeScript, error handling, loading states, and proper SEO
                  configuration.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="border-t py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-8 text-3xl font-bold">Try Our Demo Apps</h2>
          <div className="flex justify-center gap-4">
            <Button asChild variant="outline" size="lg">
              <Link href="/soccer">⚽ Live Soccer Scores</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Check out our live soccer scores demo - no login required!
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="mx-auto max-w-2xl space-y-8">
          <h2 className="text-3xl font-bold">Ready to Build?</h2>
          <p className="text-lg text-muted-foreground">
            Start building your next SaaS app with App Kit today.
          </p>
          <Button asChild size="lg">
            <Link href="/login">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
