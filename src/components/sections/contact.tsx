"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto">
        <FadeIn>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              Have questions or need to arrange care? We'd love to hear from you.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-lg">
            <Card>
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
                <CardDescription>
                  Or email us directly at <a href="mailto:devan_jayanthi@yahoo.com" className="font-medium text-primary underline-offset-4 hover:underline">devan_jayanthi@yahoo.com</a>
                </CardDescription>
              </CardHeader>
              <form onSubmit={(e) => e.preventDefault()}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" required/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" required/>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Your message..." required/>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Send Message</Button>
                </CardFooter>
              </form>
            </Card>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
