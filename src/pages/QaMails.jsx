export default function QaMails() {
  return (
    <section
      style={{
        width: '100%',
        maxWidth: '960px',
        margin: '0 auto',
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <iframe
        src="https://qa-mails-soporte-programas.netlify.app/"
        title="Generador de Mails QA — Equipo ANSES"
        allow="clipboard-write"
        style={{
          width: '100%',
          minHeight: '780px',
          border: 'none',
          borderRadius: '16px',
          backgroundColor: '#020617',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
        }}
      />
    </section>
  );
}
