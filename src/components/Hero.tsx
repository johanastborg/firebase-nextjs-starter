import DateButton from "./DateButton";

export default function Hero() {
    return (
        <section className="relative overflow-hidden py-24 lg:py-32 bg-background text-foreground">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Build Faster with <span className="text-foreground">Next.js</span>
                </h1>
                <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                    A premium, high-performance starter template designed to help you ship your ideas with speed and style.
                </p>
                <div className="flex justify-center gap-4">
                    <a
                        href="#"
                        className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-200"
                    >
                        Get Started
                    </a>
                    <a
                        href="#"
                        className="rounded-full border border-input bg-background px-8 py-3 text-sm font-semibold text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                    >
                        Learn More
                    </a>
                </div>
                <DateButton />
            </div>
            {/* Decorative background element */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[800px] h-[400px] bg-primary/20 blur-[100px] rounded-full opacity-50 pointer-events-none" />
        </section>
    );
}
