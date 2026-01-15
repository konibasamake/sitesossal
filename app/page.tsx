"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useToast } from "@/hooks/use-toast"
import Header from "@/components/Header"
import ServiceModal from "@/components/ServiceModal"
import { ArrowRight, CheckCircle, Mail, Phone, MapPin, Star, Shield, Lock, Zap } from "lucide-react"

import companyData from "@/src/data/company.json"
import servicesData from "@/src/data/services.json"

export default function HomePage() {
    const { toast } = useToast()
    const [selectedService, setSelectedService] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    })

    const handleServiceClick = (service: any) => {
        setSelectedService(service)
        setIsModalOpen(true)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        await new Promise((resolve) => setTimeout(resolve, 1000))
        toast({
            title: "Message envoyé !",
            description: "Nous vous recontacterons dans les plus brefs délais.",
        })
        setFormData({ name: "", email: "", phone: "", message: "" })
    }

    const key = (s: string) => s.trim().toLowerCase()

    const categoryImages: Record<string, string> = {
        formations: "/formations.jpg",
        sensibilisations: "/sensibilisations.jpg",
        "gouvernance, gestion des risques et conformité": "/gouvernance.jpg",
        autres: "/autres.jpg",
        "assistance technique": "/assistance-technique.jpg",
        maintenance: "/maintenance.jpg",
        "solutions it": "/solutions-it.jpg",
        "installation et mise en place": "/installation.jpg",
    }

    const galleryImages: Record<string, string> = {
        "modern office workspace": "/gallery-office.jpg",
        "team collaboration meeting": "/gallery-office.jpg",
        "computer programming code": "/gallery-office.jpg",
        "server room infrastructure": "/gallery-office.jpg",
        "mobile app development": "/gallery-office.jpg",
        "cloud computing visualization": "/gallery-office.jpg",
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    return (
        <div className="min-h-screen">
            <Header />

            {/* Hero Section */}
            <section id="accueil" className="relative h-screen flex items-center justify-center matrix-bg digital-grid">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />

                    <div className="absolute inset-0">
                        <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                            <defs>
                                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="rgba(0, 212, 255, 0.3)" />
                                    <stop offset="50%" stopColor="rgba(124, 58, 237, 0.2)" />
                                    <stop offset="100%" stopColor="rgba(0, 212, 255, 0.1)" />
                                </linearGradient>
                            </defs>

                            <path
                                d="M0,400 Q300,200 600,400 T1200,400 L1200,800 L0,800 Z"
                                fill="url(#waveGradient)"
                                className="animate-pulse"
                            />
                            <path
                                d="M0,500 Q400,300 800,500 T1200,500 L1200,800 L0,800 Z"
                                fill="rgba(0, 212, 255, 0.1)"
                                className="animate-pulse"
                                style={{ animationDelay: "1s" }}
                            />

                            {Array.from({ length: 20 }).map((_, i) => (
                                <line
                                    key={i}
                                    x1={i * 60}
                                    y1="0"
                                    x2={i * 60}
                                    y2="800"
                                    stroke="rgba(0, 212, 255, 0.1)"
                                    strokeWidth="1"
                                    className="animate-pulse"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                />
                            ))}

                            {Array.from({ length: 15 }).map((_, i) => (
                                <circle
                                    key={i}
                                    cx={Math.random() * 1200}
                                    cy={Math.random() * 800}
                                    r="2"
                                    fill="rgba(0, 212, 255, 0.6)"
                                    className="animate-ping"
                                    style={{ animationDelay: `${Math.random() * 3}s` }}
                                />
                            ))}
                        </svg>
                    </div>

                    <div className="absolute top-20 left-20 animate-bounce" style={{ animationDelay: "0s" }}>
                        <Shield className="h-8 w-8 text-primary/30" />
                    </div>
                    <div className="absolute top-40 right-32 animate-bounce" style={{ animationDelay: "1s" }}>
                        <Lock className="h-6 w-6 text-primary/40" />
                    </div>
                    <div className="absolute bottom-40 left-32 animate-bounce" style={{ animationDelay: "2s" }}>
                        <Zap className="h-7 w-7 text-primary/35" />
                    </div>
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 cyber-text glitch-text">{companyData.name}</h1>
                    <p className="text-xl md:text-2xl text-primary text-pretty mb-8 max-w-2xl mx-auto cyber-glow">{companyData.tagline}</p>
                    <p className="text-lg text-muted-foreground text-pretty mb-12 max-w-3xl mx-auto">{companyData.mission}</p>
                    <Button size="lg" className="text-lg px-8 py-6 cyber-glow bg-primary hover:bg-primary/90 text-primary-foreground">
                        Sécuriser votre avenir numérique
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>

            {/* Services Section ✅ NOIR */}
            <section id="services" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Nos Services</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                            Des solutions complètes pour accompagner votre transformation digitale sécurisée
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicesData.map((category: any) => (
                            <Card
                                key={category.id}
                                className="group hover:shadow-lg transition-all duration-300 bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40"
                            >
                                <CardHeader>
                                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4 cyber-glow">
                                        <Shield className="w-8 h-8 text-primary" />
                                    </div>
                                    <CardTitle className="text-xl cyber-text">{category.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {category.items.slice(0, 3).map((item: any) => (
                                            <div key={item.id} className="flex items-start space-x-2">
                                                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-muted-foreground">{item.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Catalogue ✅ NOIR */}
            <section id="catalogue" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Notre Catalogue</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">Découvrez nos offres détaillées par catégorie</p>
                    </div>

                    {servicesData.map((category: any) => (
                        <div key={category.id} className="mb-16">
                            <h3 className="text-2xl font-bold mb-8 text-center cyber-text">{category.title}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.items.map((service: any) => (
                                    <Card
                                        key={service.id}
                                        className="group hover:shadow-lg transition-all duration-300 cursor-pointer bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40"
                                    >
                                        <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                                            <div
                                                className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                                                style={{
                                                    backgroundImage: `url('${categoryImages[key(service.name)] ?? "/autres.jpg"}')`,
                                                }}
                                            />
                                        </div>
                                        <CardHeader>
                                            <CardTitle className="text-lg cyber-text">{service.name}</CardTitle>
                                            <CardDescription>{service.summary}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {service.tags.slice(0, 3).map((tag: string) => (
                                                    <Badge key={tag} variant="secondary" className="text-xs cyber-text">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </div>
                                            <Button variant="outline" className="w-full bg-transparent cyber-glow" onClick={() => handleServiceClick(service)}>
                                                En savoir plus
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About ✅ NOIR */}
            <section id="apropos" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-balance mb-6 cyber-text">À propos de nous</h2>
                            <p className="text-lg text-muted-foreground text-pretty mb-8">{companyData.mission}</p>

                            <div className="space-y-4 mb-8">
                                <h3 className="text-xl font-semibold cyber-text">Nos valeurs :</h3>
                                {companyData.values.map((value: string, index: number) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <CheckCircle className="h-5 w-5 text-primary" />
                                        <span>{value}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold cyber-text">Pourquoi nous choisir :</h3>
                                {companyData.benefits.map((benefit: string, index: number) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <Star className="h-5 w-5 text-primary" />
                                        <span>{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="aspect-[3/2] overflow-hidden rounded-2xl shadow-2xl cyber-glow">
                            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('/Article-Blogue-MS-YAZ-1.png')` }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Galerie ✅ NOIR */}
            <section id="galerie" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Notre Galerie</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                            Découvrez nos réalisations et notre environnement de travail
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { ratio: "1/1", query: "modern office workspace" },
                            { ratio: "4/3", query: "team collaboration meeting" },
                            { ratio: "1/1", query: "computer programming code" },
                            { ratio: "4/3", query: "server room infrastructure" },
                            { ratio: "1/1", query: "mobile app development" },
                            { ratio: "4/3", query: "cloud computing visualization" },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className={`aspect-[${item.ratio}] overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 cyber-glow`}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-300"
                                    style={{
                                        backgroundImage: `url('${galleryImages[item.query] ?? "/autres.jpg"}')`,
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Témoignages ✅ NOIR */}
            <section id="temoignages" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Témoignages</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">Ce que disent nos clients</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Marie Dubois",
                                company: "StartupTech",
                                content:
                                    "Une équipe exceptionnelle qui a transformé notre vision en réalité. Leur expertise technique et leur accompagnement ont été déterminants pour notre succès.",
                            },
                            {
                                name: "Pierre Martin",
                                company: "InnovCorp",
                                content:
                                    "Professionnalisme, réactivité et qualité au rendez-vous. Je recommande vivement TechSolutions Pro pour tous vos projets digitaux.",
                            },
                            {
                                name: "Sophie Laurent",
                                company: "DigitalFirst",
                                content:
                                    "Un partenaire de confiance qui comprend nos enjeux business. Leur approche sur mesure nous a permis d'atteindre nos objectifs rapidement.",
                            },
                        ].map((testimonial, index) => (
                            <Card key={index} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 cyber-glow">
                                <CardContent className="p-6">
                                    <div className="mb-4">
                                        <h4 className="font-semibold cyber-text">{testimonial.name}</h4>
                                        <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                                    </div>
                                    <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                                    <div className="flex mt-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ ✅ NOIR */}
            <section id="faq" className="py-24 section-black">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Questions Fréquentes</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">Trouvez les réponses à vos questions</p>
                    </div>

                    <Accordion type="single" collapsible className="space-y-4 cyber-glow">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Quels sont vos délais de réalisation ?</AccordionTrigger>
                            <AccordionContent>
                                Les délais varient selon la complexité du projet. Pour un site web standard, comptez 4-6 semaines. Pour une application plus complexe, 3-6 mois. Nous établissons un planning détaillé dès le début du projet.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>Proposez-vous un support après livraison ?</AccordionTrigger>
                            <AccordionContent>
                                Oui, nous proposons différents niveaux de support : maintenance corrective, évolutive, et support technique 24/7. Nous restons votre partenaire sur le long terme.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3">
                            <AccordionTrigger>Comment se déroule un projet ?</AccordionTrigger>
                            <AccordionContent>
                                Notre processus comprend 5 étapes : analyse des besoins, conception, développement, tests et déploiement. Vous êtes impliqué à chaque étape avec des points réguliers.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4">
                            <AccordionTrigger>Travaillez-vous avec des petites entreprises ?</AccordionTrigger>
                            <AccordionContent>
                                Absolument ! Nous accompagnons des entreprises de toutes tailles, des startups aux grands groupes. Nos solutions s&apos;adaptent à votre budget et vos besoins spécifiques.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </section>

            {/* Contact ✅ NOIR */}
            <section id="contact" className="py-24 section-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-balance mb-4 cyber-text">Contactez-nous</h2>
                        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                            Prêt à sécuriser votre transformation digitale ? Parlons-en !
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div className="flex items-start space-x-4">
                                <Phone className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-2 cyber-text">Téléphone</h3>
                                    {companyData.contacts.phones.map((phone: string, index: number) => (
                                        <p key={index} className="text-muted-foreground">
                                            <a href={`tel:${phone}`} className="hover:text-primary transition-colors cyber-text">
                                                {phone}
                                            </a>
                                        </p>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <Mail className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-2 cyber-text">Email</h3>
                                    <p className="text-muted-foreground">
                                        <a href={`mailto:${companyData.contacts.email}`} className="hover:text-primary transition-colors cyber-text">
                                            {companyData.contacts.email}
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <MapPin className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold mb-2 cyber-text">Adresse</h3>
                                    <p className="text-muted-foreground">{companyData.contacts.address}</p>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-secondary text-secondary-foreground py-12 matrix-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center relative z-10">
                        <h3 className="text-2xl font-bold mb-4 cyber-text">{companyData.name}</h3>
                        <p className="text-secondary-foreground/80 mb-6">{companyData.tagline}</p>

                        <div className="flex justify-center space-x-6 mb-8">
                            {[
                                { name: "Accueil", href: "#accueil" },
                                { name: "Services", href: "#services" },
                                { name: "À propos", href: "#apropos" },
                                { name: "Contact", href: "#contact" },
                            ].map((item) => (
                                <a key={item.name} href={item.href} className="hover:text-primary transition-colors text-secondary-foreground cyber-text">
                                    {item.name}
                                </a>
                            ))}
                        </div>

                        <div className="border-t border-secondary-foreground/20 pt-8">
                            <p className="text-secondary-foreground/60">© 2024 {companyData.name}. Tous droits réservés.</p>
                        </div>
                    </div>
                </div>
            </footer>

            <ServiceModal service={selectedService} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    )
}