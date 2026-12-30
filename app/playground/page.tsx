"use client";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { playgroundItems } from "@/lib/data/playground";
import Link from "next/link";

export default function Playground() {
  return (
    <main className="min-h-screen bg-page-gradient bg-grid">
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 flex flex-col gap-6">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {playgroundItems.map((item) => (
              <Card key={item.slug} className="flex flex-col gap-4">
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div>
                      <CardTitle>{item.title.en}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <p className="text-base text-base-muted">{item.description.en}</p>
                  <div className="pt-2">
                    <Link
                      href={item.link}
                      className={buttonVariants({ variant: "ghost", size: "md" })}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={`Open ${item.title.en}`}
                    >
                      {item.slug === "pdf-util" ? "Go to PDF Util" : "Open demo"}
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
