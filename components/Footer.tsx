export default function Footer() {
    return (
        <footer id="footer" className="w-full border-t border-slate-200 bg-white px-8 py-6 mt-auto">
            <div className="max-w-[1440px] mx-auto flex justify-between items-center text-xs text-slate-400 font-medium">
                <div>© 2024 Fintech Solutions Internal Tool. All rights reserved.</div>
                <div className="flex gap-8">
                    <a href="#" className="hover:text-blue-600 transition-colors">Help Center</a>
                    <a href="#" className="hover:text-blue-600 transition-colors">Data Policy</a>
                    <a href="#" className="hover:text-blue-600 transition-colors">Support ID: #992-102</a>
                </div>
            </div>
        </footer>
    );
}
