import Link from "next/link";
import { ArrowRight, PawPrint, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/shared/Container";
import { buttonStyles } from "@/components/shared/buttonStyles";

/**
 * Drop the hero photo at /public/images/hero-dogs.jpg (wide, dogs on the right).
 * If the file is missing the brand gradient behind it shows instead.
 */
const HERO_IMAGE = "/images/dogs/hero-dogs.jpg";

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-brand bg-cover bg-[position:70%_center] text-white"
      style={{ backgroundImage: `url(${HERO_IMAGE}), linear-gradient(120deg, #3e3b57 0%, #504d6c 100%)` }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />

      <Container className="relative flex min-h-[460px] flex-col justify-center py-14 lg:min-h-[520px]">
        <div className="max-w-xl">
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] drop-shadow sm:text-5xl lg:text-[3.5rem]">
            Everything Your Dog Needs,
            <span className="block text-sand">In One Place.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/95 drop-shadow sm:text-xl">
            Discover your next companion, shop trusted products and access professional dog-care services.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dogs" className={buttonStyles({ variant: "primary", size: "lg" })}>
              <PawPrint className="size-5" aria-hidden="true" />
              Find a Dog
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link href="/shop" className={buttonStyles({ variant: "outlineLight", size: "lg" })}>
              <ShoppingBag className="size-5" aria-hidden="true" />
              Shop Products
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="absolute right-8 top-10 hidden -rotate-6 font-script text-4xl leading-tight text-white drop-shadow-lg xl:block"
        >
          {siteConfig.slogan.split(". ")[0]}.
          <br />
          {siteConfig.slogan.split(". ")[1]}
          <span className="mt-1 block h-1 w-40 -rotate-2 rounded-full bg-accent" />
        </p>
      </Container>
    </section>
  );
}
