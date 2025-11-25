import React from 'react';
import { Download, MessageCircle, LogOut } from 'lucide-react';

const DownloadPage = ({ user, onLogout }) => {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <nav className="container" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); onLogout(); }}
                    style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none' }}
                >
                    SINABRO
                </a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ color: 'var(--text-sub)', fontSize: '0.9rem' }}>{user.email}</span>
                    <button
                        onClick={onLogout}
                        className="btn btn-outline"
                        style={{ padding: '0.5rem', border: 'none' }}
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </nav>

            <main className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
                <div className="card text-center" style={{ maxWidth: '600px', width: '100%', padding: '3rem' }}>
                    <div style={{ width: '80px', height: '80px', background: 'var(--secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                        <Download size={40} color="var(--primary)" />
                    </div>

                    <h1 className="mb-4">You're In!</h1>
                    <p className="mb-8" style={{ color: 'var(--text-sub)', fontSize: '1.1rem' }}>
                        Thank you for signing up. Here is your guidebook and community link.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {/* Download Button */}
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); alert('This would start the PDF download.'); }}
                            className="btn btn-primary"
                            style={{ padding: '1rem', fontSize: '1.1rem' }}
                        >
                            <Download size={24} style={{ marginRight: '10px' }} />
                            Download Guidebook (PDF)
                        </a>

                        {/* WhatsApp Button */}
                        <a
                            href="https://chat.whatsapp.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                            style={{
                                backgroundColor: '#25D366',
                                color: 'white',
                                padding: '1rem',
                                fontSize: '1.1rem',
                                marginTop: '1rem'
                            }}
                        >
                            <MessageCircle size={24} style={{ marginRight: '10px' }} />
                            Join WhatsApp Group
                        </a>
                    </div>

                    <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-sub)' }}>
                        * Don't miss out on daily updates in the group!
                    </p>
                </div>
            </main>
        </div>
    );
};

export default DownloadPage;
