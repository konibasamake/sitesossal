"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface Service {
  id: string
  name: string
  summary: string
  tags: string[]
}

interface ServiceModalProps {
  service: Service | null
  isOpen: boolean
  onClose: () => void
}

export default function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
  if (!isOpen || !service) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-popover" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-card-foreground">{service.name}</h3>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-4">
            <p className="text-muted-foreground text-lg">{service.summary}</p>

            <div className="space-y-4">
              <h4 className="font-semibold text-card-foreground">Technologies utilisées :</h4>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-card-foreground">Détails du service :</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>• Analyse des besoins et conception sur mesure</p>
                <p>• Développement avec les dernières technologies</p>
                <p>• Tests complets et assurance qualité</p>
                <p>• Déploiement et mise en production</p>
                <p>• Support et maintenance continue</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <Button className="w-full">Demander un devis</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
