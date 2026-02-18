'use client';

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from 'next/link';
import Image from 'next/image';

function Header() {
  return (
    <AppBar
      position="absolute"
      color="transparent"
      elevation={0}
      sx={{
        borderBottom: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        color: 'common.white', // Ensure text is white over video
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{ position: 'relative', height: 60, width: 'auto', minWidth: 120 }}>
            <Image
              src="/assets/logo-celion.png"
              alt="Logo"
              fill
              style={{ objectFit: 'contain', objectPosition: 'left' }}
              sizes="(max-width: 768px) 100px, 150px"
              priority
            />
          </Box>

          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <Button
              component={Link}
              href="mailto:yosoyfreeboss@gmail.com"
              sx={{
                my: 2,
                color: 'common.white',
                display: 'block',
                border: '1px solid white',
                borderRadius: '20px',
                px: 3,
                '&:hover': {
                  bgcolor: 'common.white',
                  color: 'primary.main',
                },
              }}
            >
              Contacto
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default Header;
