"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Github, Linkedin, Mail, Send, Loader2 } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  })
  const [errors, setErrors] = useState({
    nome: "",
    email: "",
    mensagem: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const validateForm = () => {
    const newErrors = {
      nome: "",
      email: "",
      mensagem: "",
    }
    let isValid = true

    if (!formData.nome.trim()) {
      newErrors.nome = "Nome é obrigatório"
      isValid = false
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório"
      isValid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email inválido"
      isValid = false
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = "Mensagem é obrigatória"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("https://api-apontamento.vercel.app/api/apontamento/entraremContato", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ nome: "", email: "", mensagem: "" })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">Vamos trabalhar juntos?</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Estou sempre aberto a novos projetos e oportunidades. Entre em contato e vamos conversar sobre como posso
            ajudar a transformar suas ideias em realidade.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome</Label>
                  <Input
                    id="nome"
                    name="nome"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={handleChange}
                    className={errors.nome ? "border-red-500" : ""}
                  />
                  {errors.nome && <p className="text-sm text-red-500">{errors.nome}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu.email@exemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem">Mensagem</Label>
                  <Textarea
                    id="mensagem"
                    name="mensagem"
                    placeholder="Conte-me sobre seu projeto ou ideia..."
                    rows={6}
                    value={formData.mensagem}
                    onChange={handleChange}
                    className={errors.mensagem ? "border-red-500" : ""}
                  />
                  {errors.mensagem && <p className="text-sm text-red-500">{errors.mensagem}</p>}
                </div>

                {submitStatus === "success" && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-md">
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Mensagem enviada com sucesso! Retornarei em breve.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-md">
                    <p className="text-sm text-red-600 dark:text-red-400">
                      Erro ao enviar mensagem. Tente novamente mais tarde.
                    </p>
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-sm text-muted-foreground">alejandrogomes23@hotmail.com</p>
              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                <a href="mailto:alejandrogomes23@hotmail.com">Enviar Email</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Github className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-sm text-muted-foreground">@AlejandroTurtle</p>
              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                <a href="https://github.com/AlejandroTurtle" target="_blank" rel="noopener noreferrer">
                  Ver Perfil
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6 text-center space-y-4">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Linkedin className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-sm text-muted-foreground">Conecte-se comigo</p>
              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                <a href="https://www.linkedin.com/in/alejandro-gomes/" target="_blank" rel="noopener noreferrer">
                  Conectar
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <footer className="mt-24 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Alejandro Gomes. Todos os direitos reservados.</p>
        </footer>
      </div>
    </section>
  )
}
