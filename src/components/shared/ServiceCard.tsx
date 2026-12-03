import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  showImage?: boolean;
}

export function ServiceCard({ service, showImage = false }: ServiceCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-slate-200/90 hover:-translate-y-1 hover:border-royal/30 hover:shadow-lg transition-all duration-300">
      {showImage && (
        <div className="relative h-48 w-full overflow-hidden bg-navy">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/20 to-transparent" />
          <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-navy shadow-md">
            <ServiceIcon name={service.icon} className="h-5 w-5 text-royal" />
          </div>
        </div>
      )}

      <CardHeader className={showImage ? "pt-5" : ""}>
        {!showImage && (
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-royal ring-1 ring-royal/15 transition-colors group-hover:bg-navy group-hover:text-gold-light">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </div>
        )}
        <CardTitle className="group-hover:text-royal transition-colors">
          {service.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm leading-relaxed text-slate-600">
          {showImage ? service.longDescription : service.description}
        </p>
        {showImage && (
          <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
            {service.highlights.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" size="sm" className="w-full justify-between group-hover:border-royal group-hover:text-royal">
          <Link href={service.href}>
            Learn More
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
