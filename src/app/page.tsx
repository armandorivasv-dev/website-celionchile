import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/landing/Hero';
import Longevity from '@/components/sections/landing/Longevity';
import Box from '@mui/material/Box';

export default function Home() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Hero />
        <Longevity />
      </Box>
      <Footer />
    </Box>
  );
}
