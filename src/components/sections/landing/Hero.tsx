'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

export default function Hero() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'common.white',
      }}
    >
      {/* Background Video */}
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source
          src="https://s3.us-east-1.amazonaws.com/assets.celion/video/celionColor.mp4"
          type="video/mp4"
        />
      </Box>

      {/* Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: alpha(theme.palette.common.black, 0.4), // Dark overlay for text readability
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
        }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 2,
            textShadow: '0px 4px 10px rgba(0,0,0,0.5)',
            fontSize: { xs: '3rem', md: '5rem' }, // Responsive font size
            letterSpacing: '-0.02em',
          }}
        >
          Próxima Apertura <br />
          <Box component="span" sx={{ color: theme.palette.primary.main }}>
            en Chile
          </Box>
        </Typography>

        <Typography
          variant="h5"
          sx={{
            mb: 6,
            fontWeight: 300,
            textShadow: '0px 2px 5px rgba(0,0,0,0.5)',
            maxWidth: '800px',
            mx: 'auto',
          }}
        >
          Estamos preparando todo para llevar el bienestar celular a tu vida. Muy pronto podrás
          disfrutar de nuestros productos en Chile.
        </Typography>
      </Container>
    </Box>
  );
}
