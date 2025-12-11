import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Chip,
  IconButton,
  Snackbar,
  AppBar,
  Toolbar,
  Fade,
  Divider,
  LinearProgress
} from '@mui/material';
import axios from 'axios';

export default function EmailGenerator() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [error, setError] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const tones = [
    { value: 'professional', label: 'Professionnel', emoji: '💼' },
    { value: 'friendly', label: 'Amical', emoji: '😊' },
    { value: 'formal', label: 'Formel', emoji: '🎩' },
    { value: 'casual', label: 'Décontracté', emoji: '👋' },
    { value: 'enthusiastic', label: 'Enthousiaste', emoji: '🎉' },
  ];

  const handleGenerate = async () => {
    if (!emailContent.trim()) {
      setError('Veuillez entrer le contenu de l\'email');
      return;
    }

    setLoading(true);
    setError('');
    setGeneratedEmail('');

    try {
      const response = await axios.post('http://localhost:8080/api/email/generate', {
        emailContent: emailContent,
        tone: tone,
      });

      if (response.data.success) {
        setGeneratedEmail(response.data.generatedReply);
      } else {
        setError(response.data.error || 'Une erreur est survenue');
      }
    } catch (err) {
      console.error('Error:', err);
      // If server returned a response, prefer its message (helps debug 500 from backend)
      if (err && err.response) {
        // backend now returns { success:false, error: '...' }
        const serverData = err.response.data || {};
        const serverMsg = serverData.error || serverData.message || JSON.stringify(serverData);
        setError(`Erreur serveur (${err.response.status}): ${serverMsg}`);
      } else if (err && err.request) {
        setError('Impossible de se connecter au serveur. Vérifiez que votre backend est démarré.');
      } else {
        setError(err.message || 'Une erreur est survenue');
      }
      // Helpful debug: full response in console
      if (err && err.response) console.debug('Server response body:', err.response.data);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail);
    setSnackbarOpen(true);
  };

  const handleReset = () => {
    setEmailContent('');
    setGeneratedEmail('');
    setError('');
    setTone('professional');
  };

  return (
    <Box sx={{ 
      flexGrow: 1, 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      py: 4
    }}>
      {/* Header */}
      <Container maxWidth="lg">
        <Paper 
          elevation={3} 
          sx={{ 
            p: 3, 
            mb: 4, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box 
              sx={{ 
                fontSize: '3rem',
                animation: 'bounce 2s infinite'
              }}
            >
              📧
            </Box>
            <Box>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Email Generator AI
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.95 }}>
                ✨ Générez des réponses professionnelles en quelques secondes avec l'IA
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Main Content */}
        <Grid container spacing={3}>
          {/* Input Section */}
          <Grid item xs={12} md={6}>
            <Paper 
              elevation={4} 
              sx={{ 
                p: 3, 
                height: '100%',
                borderRadius: 3,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                <Typography variant="h3" component="span">✨</Typography>
                <Typography variant="h6" fontWeight="bold" color="primary">
                  Email à traiter
                </Typography>
              </Box>

              <TextField
                fullWidth
                multiline
                rows={9}
                variant="outlined"
                label="📝 Contenu de l'email reçu"
                placeholder="Collez ici le contenu de l'email auquel vous souhaitez répondre..."
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                disabled={loading}
                sx={{ 
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '&:hover fieldset': {
                      borderColor: 'primary.main',
                    },
                  }
                }}
              />

              <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 'bold', color: 'text.primary' }}>
                🎭 Choisissez le ton de la réponse
              </Typography>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 3 }}>
                {tones.map((t) => (
                  <Chip
                    key={t.value}
                    label={`${t.emoji} ${t.label}`}
                    onClick={() => setTone(t.value)}
                    disabled={loading}
                    color={tone === t.value ? 'primary' : 'default'}
                    variant={tone === t.value ? 'filled' : 'outlined'}
                    sx={{
                      fontSize: '0.95rem',
                      py: 2.5,
                      px: 2,
                      fontWeight: tone === t.value ? 'bold' : 'normal',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'scale(1.08)',
                        boxShadow: 2,
                      },
                    }}
                  />
                ))}
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleGenerate}
                  disabled={loading || !emailContent.trim()}
                  sx={{
                    py: 1.8,
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      transform: 'scale(1.02)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  {loading ? (
                    <>
                      <CircularProgress size={24} sx={{ mr: 1, color: 'white' }} />
                      Génération en cours...
                    </>
                  ) : (
                    <>
                      🚀 Générer la réponse
                    </>
                  )}
                </Button>

                <Button
                  variant="outlined"
                  onClick={handleReset}
                  disabled={loading}
                  sx={{
                    px: 3,
                    borderRadius: 2,
                    fontSize: '1.5rem',
                    minWidth: 'auto',
                  }}
                >
                  🔄
                </Button>
              </Box>

              {loading && (
                <LinearProgress 
                  sx={{ 
                    mt: 2, 
                    borderRadius: 1,
                    height: 6
                  }} 
                />
              )}
            </Paper>
          </Grid>

          {/* Output Section */}
          <Grid item xs={12} md={6}>
            <Paper 
              elevation={4} 
              sx={{ 
                p: 3, 
                height: '100%',
                borderRadius: 3,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="h3" component="span">📨</Typography>
                  <Typography variant="h6" fontWeight="bold" color="secondary">
                    Réponse générée
                  </Typography>
                </Box>

                {generatedEmail && (
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={handleCopy}
                    sx={{ borderRadius: 2 }}
                  >
                    📋 Copier
                  </Button>
                )}
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* Empty State */}
              {!generatedEmail && !loading && !error && (
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 450,
                    color: 'text.secondary',
                    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                    borderRadius: 3,
                    p: 3
                  }}
                >
                  <Typography variant="h1" sx={{ mb: 2, opacity: 0.3 }}>
                    ✨
                  </Typography>
                  <Typography variant="h6" align="center" color="text.secondary">
                    La réponse générée apparaîtra ici
                  </Typography>
                  <Typography variant="body2" align="center" color="text.secondary" sx={{ mt: 1 }}>
                    Entrez un email et cliquez sur "Générer"
                  </Typography>
                </Box>
              )}

              {/* Loading State */}
              {loading && (
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 450,
                    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                    borderRadius: 3
                  }}
                >
                  <CircularProgress size={70} thickness={4} sx={{ mb: 3 }} />
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    🤖 Génération en cours...
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    L'IA rédige votre réponse professionnelle
                  </Typography>
                </Box>
              )}

              {/* Error State */}
              {error && (
                <Alert 
                  severity="error" 
                  sx={{ 
                    mb: 2,
                    borderRadius: 2,
                    fontSize: '1rem'
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    ❌ Erreur
                  </Typography>
                  <Typography variant="body2">{error}</Typography>
                </Alert>
              )}

              {/* Success State */}
              {generatedEmail && (
                <Fade in={true} timeout={800}>
                  <Box>
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        mb: 2, 
                        background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
                        borderRadius: 3,
                        border: 'none'
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="body1"
                          sx={{
                            whiteSpace: 'pre-wrap',
                            lineHeight: 1.9,
                            color: 'text.primary',
                            fontSize: '1rem'
                          }}
                        >
                          {generatedEmail}
                        </Typography>
                      </CardContent>
                    </Card>

                    <Alert 
                      severity="success" 
                      sx={{ 
                        borderRadius: 2,
                        fontSize: '0.95rem'
                      }}
                    >
                      <Typography variant="body2" fontWeight="bold">
                        ✅ Réponse générée avec succès!
                      </Typography>
                      <Typography variant="caption">
                        Vous pouvez copier et personnaliser cette réponse selon vos besoins
                      </Typography>
                    </Alert>
                  </Box>
                </Fade>
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Paper
            elevation={3}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 4,
              py: 2,
              borderRadius: 5,
              background: 'white'
            }}
          >
            <Typography variant="h5">✨</Typography>
            <Typography variant="body1" color="text.secondary">
              Propulsé par{' '}
              <Typography component="span" fontWeight="bold" color="primary">
                Gemini AI
              </Typography>
            </Typography>
          </Paper>
        </Box>
      </Container>

      {/* Snackbar for copy confirmation */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message="✅ Copié dans le presse-papier!"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          '& .MuiSnackbarContent-root': {
            fontSize: '1rem',
            fontWeight: 'bold',
            borderRadius: 3
          }
        }}
      />

      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </Box>
  );
}