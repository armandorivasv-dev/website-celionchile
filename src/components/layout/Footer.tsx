'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import { useTheme } from '@mui/material/styles';

function Copyright() {
  return (
    <Typography variant="body2" color="inherit" align="center" sx={{ opacity: 0.7 }}>
      {'Copyright © '}
      <Link color="inherit" href="https://celion.cl/">
        Celion Chile
      </Link>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{ bgcolor: theme.palette.primary.dark, color: 'common.white', py: 6 }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h6"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700, letterSpacing: 1 }}
        >
          CELION WORLD
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          color="inherit"
          component="p"
          sx={{ mb: 3, opacity: 0.8 }}
        >
          Transformando vidas a través de la ciencia y la naturaleza.
        </Typography>
        <Copyright />
      </Container>
    </Box>
  );
}
