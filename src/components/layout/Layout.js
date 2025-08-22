import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { MusicNote as MusicNoteIcon, PlaylistPlay as PlaylistPlayIcon } from '@mui/icons-material';

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleGoToSongs = () => {
    navigate('/songs');
  };

  const handleGoToPlaylists = () => {
    navigate('/playlists');
  };

  const handleGoToHome = () => {
    navigate('/songs');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <MusicNoteIcon sx={{ mr: 2 }} />
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              flexGrow: 1,
              cursor: 'pointer',
              '&:hover': {
                opacity: 0.8,
                textDecoration: 'underline'
              }
            }}
            onClick={handleGoToHome}
          >
            Music App
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Typography variant="body2" sx={{ mr: 2 }}>
              Welcome, {user?.name || 'User'}!
            </Typography>
            
            <Button
              color="inherit"
              onClick={handleGoToSongs}
              startIcon={<MusicNoteIcon />}
            >
              My Songs
            </Button>
            
            <Button
              color="inherit"
              onClick={handleGoToPlaylists}
              startIcon={<PlaylistPlayIcon />}
            >
              Playlists
            </Button>
            
            <Button
              color="inherit"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      
      <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  );
};

export default Layout;
