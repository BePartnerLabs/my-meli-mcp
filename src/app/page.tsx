import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent  } from "@/components/ui/card";
import { Code, ArrowRight, Zap, Shield, Database, Globe, LinkIcon } from "lucide-react";
import Link from "next/link";

export default function Home() {
	return (
		 <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Code className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">MCP Bridge</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Características
            </a>
            <a
              href="#integration"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Integración
            </a>
            <a
              href="#docs"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Documentación
            </a>
          </nav>
		<nav className="flex items-center space-x-4">
          <Button asChild>
            <Link href="/sign-in">
				Login
            	<ArrowRight className="ml-2 h-4 w-4" />
			</Link>
          </Button>
		  <Button variant="secondary" asChild>
            <Link href="/sign-up">
				Sign up
            	<ArrowRight className="ml-2 h-4 w-4" />
			</Link>
          </Button>
		  </nav>	
        </div>
      </header>

      {/* Hero Section */}
      <section className="container px-4 py-16 md:px-6 md:py-24 mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-4">
            Model Context Protocol
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
            Conecta con <span className="text-primary">MercadoLibre</span> de forma inteligente
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            Nuestra aplicación MCP actúa como un puente inteligente entre tu sistema y la API de MercadoLibre,
            proporcionando conectividad seamless y capacidades avanzadas de integración.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Explorar API
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Ver Documentación
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container px-4 py-16 md:px-6 mx-auto">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Capacidades del MCP</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Funcionalidades diseñadas para maximizar tu integración con MercadoLibre
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Conexión Rápida</CardTitle>
                <CardDescription>
                  Establece conexiones instantáneas con la API de MercadoLibre usando protocolos optimizados
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Más información
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Seguridad Avanzada</CardTitle>
                <CardDescription>
                  Autenticación OAuth 2.0 y encriptación end-to-end para proteger tus datos y transacciones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Ver seguridad
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Database className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Gestión de Datos</CardTitle>
                <CardDescription>
                  Sincronización automática de productos, órdenes y métricas con tu sistema local
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                  Explorar datos
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integration Flow Section */}
      <section id="integration" className="bg-muted/50 py-16 mx-auto">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Flujo de Integración</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Cómo MCP Bridge conecta tu aplicación con MercadoLibre
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                  <Globe className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">Tu Aplicación</h3>
                <p className="mt-2 text-muted-foreground">
                  Envía solicitudes a través de nuestro MCP usando protocolos estándar
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <LinkIcon className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">MCP Bridge</h3>
                <p className="mt-2 text-muted-foreground">
                  Procesa, autentica y optimiza las comunicaciones bidireccionales
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                  <Database className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">MercadoLibre API</h3>
                <p className="mt-2 text-muted-foreground">
                  Recibe y responde con datos actualizados de productos y transacciones
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 py-16 md:px-6 mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">¿Listo para integrar?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comienza a usar MCP Bridge hoy y conecta tu aplicación con MercadoLibre en minutos
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Comenzar Integración
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Contactar Soporte
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container px-4 py-8 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center space-x-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                <Code className="h-3 w-3 text-primary-foreground" />
              </div>
              <span className="font-semibold">MCP Bridge</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacidad
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Términos
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contacto
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
	);
}
