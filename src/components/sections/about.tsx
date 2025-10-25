import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";

export function About() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-us-image");

  return (
    <section id="about" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto">
        <FadeIn>
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  Compassionate In-Home Care
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We are a home nursing recruiting company dedicated to offering compassionate and professional care. Our mission is to ensure your loved ones are comfortable and well-cared for in their familiar surroundings by providing highly qualified nurses directly to their homes.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center">
              {aboutImage && (
                <Card className="overflow-hidden rounded-lg shadow-lg">
                  <CardContent className="p-0">
                    <Image
                      src={aboutImage.imageUrl}
                      alt={aboutImage.description}
                      data-ai-hint={aboutImage.imageHint}
                      width={600}
                      height={800}
                      className="aspect-[3/4] w-full max-w-sm object-cover"
                    />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
