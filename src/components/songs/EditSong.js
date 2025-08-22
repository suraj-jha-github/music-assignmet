import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import { updateSong } from '../../store/slices/songsSlice';

const EditSong = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { songs } = useSelector((state) => state.songs);
  const [formData, setFormData] = useState({
    title: '',
    singer: '',
    year: '',
    genre: '',
    duration: '',
    album: '',
    lyrics: '',
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [songNotFound, setSongNotFound] = useState(false);

  const genres = [
    'Pop', 'Rock', 'Hip Hop', 'R&B', 'Electronic', 'Country', 'Jazz', 'Classical', 'Blues', 'Folk'
  ];

  useEffect(() => {
    const songToEdit = songs.find(song => song.id === parseInt(id));
    
    if (songToEdit) {
      setFormData({
        title: songToEdit.title || '',
        singer: songToEdit.singer || '',
        year: songToEdit.year || '',
        genre: songToEdit.genre || '',
        duration: songToEdit.duration || '',
        album: songToEdit.album || '',
        lyrics: songToEdit.lyrics || '',
      });
    } else {
      setSongNotFound(true);
    }
  }, [id, songs]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.singer.trim()) {
      newErrors.singer = 'Singer is required';
    }
    
    if (!formData.year) {
      newErrors.year = 'Year is required';
    } else if (formData.year < 1900 || formData.year > new Date().getFullYear()) {
      newErrors.year = 'Year must be between 1900 and current year';
    }
    
    if (!formData.genre) {
      newErrors.genre = 'Genre is required';
    }
    
    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    } else if (!/^\d{1,2}:\d{2}$/.test(formData.duration)) {
      newErrors.duration = 'Duration must be in format MM:SS';
    }
    
    if (!formData.album.trim()) {
      newErrors.album = 'Album is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedSong = {
        id: parseInt(id),
        ...formData,
        year: parseInt(formData.year),
      };
      
      dispatch(updateSong(updatedSong));
      navigate('/songs');
    } catch (error) {
      console.error('Error updating song:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleCancel = () => {
    navigate('/songs');
  };

  if (songNotFound) {
    return (
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 4, mt: 2 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            Song not found. It may have been deleted or doesn't exist.
          </Alert>
          <Button variant="contained" onClick={handleCancel}>
            Back to Songs
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Edit Song
        </Typography>
        
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Song Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
                disabled={loading}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Singer/Artist"
                name="singer"
                value={formData.singer}
                onChange={handleChange}
                error={!!errors.singer}
                helperText={errors.singer}
                disabled={loading}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Year"
                name="year"
                type="number"
                value={formData.year}
                onChange={handleChange}
                error={!!errors.year}
                helperText={errors.year}
                disabled={loading}
                inputProps={{
                  min: 1900,
                  max: new Date().getFullYear(),
                }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required error={!!errors.genre}>
                <InputLabel>Genre</InputLabel>
                <Select
                  name="genre"
                  value={formData.genre}
                  label="Genre"
                  onChange={handleChange}
                  disabled={loading}
                >
                  {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>
                      {genre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Duration (MM:SS)"
                name="duration"
                placeholder="3:45"
                value={formData.duration}
                onChange={handleChange}
                error={!!errors.duration}
                helperText={errors.duration || 'Format: MM:SS'}
                disabled={loading}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Album"
                name="album"
                value={formData.album}
                onChange={handleChange}
                error={!!errors.album}
                helperText={errors.album}
                disabled={loading}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Lyrics (Optional)"
                name="lyrics"
                multiline
                rows={6}
                value={formData.lyrics}
                onChange={handleChange}
                disabled={loading}
                placeholder="Enter song lyrics here..."
              />
            </Grid>
          </Grid>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
            <Button
              variant="outlined"
              onClick={handleCancel}
              disabled={loading}
              size="large"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              size="large"
            >
              {loading ? <CircularProgress size={24} /> : 'Update Song'}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default EditSong;

