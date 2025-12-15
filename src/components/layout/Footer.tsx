export default function Footer() {
    return (
        <footer className="bg-black text-white py-12 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-6 text-center md:text-left grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h2 className="text-xl font-bold uppercase italic mb-4">LJ Esports</h2>
                    <p className="text-zinc-500 text-sm">
                        The premier hub for competitive gaming and content creation.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold uppercase mb-4 text-sm tracking-widest text-zinc-400">Teams</h3>
                    <ul className="text-sm space-y-2 text-zinc-500">
                        <li>Pixies</li>
                        <li>Syndicates</li>
                        <li>TAG</li>
                        <li>Noobz</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold uppercase mb-4 text-sm tracking-widest text-zinc-400">Socials</h3>
                    <ul className="text-sm space-y-2 text-zinc-500">
                        <li>Twitter / X</li>
                        <li>Instagram</li>
                        <li>Discord</li>
                        <li>YouTube</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold uppercase mb-4 text-sm tracking-widest text-zinc-400">Agency</h3>
                    <ul className="text-sm space-y-2 text-zinc-500">
                        <li>About Us</li>
                        <li>Partners</li>
                        <li>Contact</li>
                        <li><a href="/admin" className="hover:text-amber-500 transition-colors">Admin Login</a></li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-zinc-700 text-xs mt-12">
                © {new Date().getFullYear()} LJ Esports Organization. All rights reserved.
            </div>
        </footer>
    );
}
