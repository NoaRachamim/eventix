import React from 'react';
import { useTranslation } from 'react-i18next';

function Home() {
  const { t }: { t: (key: string) => string } = useTranslation();

  return (
    <main style={{
      padding: '40px',
      maxWidth: '900px',
      margin: '0 auto',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{t("Home.Title")}</h1>
      <p style={{ fontSize: '18px', color: '#444' }}>{t("Home.Description_Text")}</p>
    </main>
  );
}

export default Home;
