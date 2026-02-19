export default function Footer() {
    return (
        <footer className="py-8 border-t border-border bg-background">
            <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
                <p>&copy; {new Date().getFullYear()} Firebase Next.js Starter. All rights reserved.</p>
            </div>
        </footer>
    );
}
