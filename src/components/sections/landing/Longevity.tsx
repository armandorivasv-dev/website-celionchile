'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import Image from 'next/image';

export default function Longevity() {
  const theme = useTheme();

  return (
    <Box sx={{ py: 10, bgcolor: '#EEEEEE' }}>
      {' '}
      {/* Darker gray for better contrast */}
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          {/* Text Column */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                textTransform: 'uppercase',
                mb: 1,
                lineHeight: 1,
                fontSize: { xs: '3rem', md: '4rem' },
                letterSpacing: '-0.02em',
              }}
            >
              Celion =
            </Typography>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                textTransform: 'uppercase',
                mb: 4,
                lineHeight: 1,
                fontSize: { xs: '3rem', md: '4rem' },
                letterSpacing: '-0.02em',
              }}
            >
              Longevidad
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1rem',
                lineHeight: 1.6,
                color: 'text.secondary',
                textAlign: 'justify',
              }}
            >
              En Celion, estamos comprometidos a crear{' '}
              <Box
                component="span"
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontStyle: 'italic',
                }}
              >
                suplementos de calidad excepcional,
              </Box>{' '}
              combinando lo mejor de la naturaleza con los últimos avances en ciencia y
              biotecnología. Cada uno de nuestros productos está cuidadosamente formulado con
              ingredientes de origen natural,{' '}
              <Box
                component="span"
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontStyle: 'italic',
                }}
              >
                para actuar a nivel celular,
              </Box>{' '}
              y que han sido seleccionados por sus beneficios científicamente comprobados, para
              brindar protección, regeneración celular y una experiencia de bienestar integral
              respaldada por la ciencia.
              <br />
              <br />
              Nuestra esencia tiene como propósito la búsqueda de la{' '}
              <Box
                component="span"
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  fontStyle: 'italic',
                }}
              >
                longevidad:
              </Box>{' '}
              disfrutar de una vida más larga, plena y saludable. Adoptar hábitos preventivos y
              complementar la alimentación con suplementos altamente efectivos es fundamental para
              optimizar la salud celular de manera significativa.
            </Typography>
          </Grid>

          {/* Image Column */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: 'auto',
                minHeight: '520px',
                borderRadius: '24px 0 0 24px',
                overflow: 'hidden',
                boxShadow: '-20px 20px 60px rgba(0,0,0,0.05)',
              }}
            >
              <Image
                src="/assets/celion-chile-image.jpeg"
                alt="Mujer con suplemento"
                fill
                style={{
                  objectFit: 'cover',
                }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
