export default function ContactPage() {
    return (
        <main className="min-h-screen pt-20 bg-black text-white flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold uppercase italic mb-4">Contact Us</h1>
                <p className="text-zinc-500">Get in touch for business inquiries.</p>
                <a href="mailto:business@ljesports.com" className="mt-4 inline-block px-6 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-zinc-200 transition">Email Us</a>
            </div>
        </main>
    );
}
