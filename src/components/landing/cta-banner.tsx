"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

export function CTABanner() {
  return (
    <section className="bg-dark-900 px-4 py-20 md:py-28">
      <FadeIn className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Pret a transformer vos donnees en decisions ?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Rejoignez plus de 1 200 startups qui utilisent PulseBoard pour piloter leur croissance.
        </p>
        <Button
          asChild
          size="lg"
          className="mt-8 bg-mint-500 px-8 text-white hover:bg-mint-600"
        >
          <Link href="/dashboard">
            Commencer gratuitement
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </FadeIn>
    </section>
  );
}
