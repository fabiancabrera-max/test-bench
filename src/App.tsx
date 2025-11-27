import { Container, Box, Typography, Button, Card, CardContent, Grid } from '@mui/material'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import CodeIcon from '@mui/icons-material/Code'
import SpeedIcon from '@mui/icons-material/Speed'

function App() {
    return (
        <Box className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
            {/* Hero Section */}
            <Container maxWidth="lg">
                <Box className="pt-20 pb-16 text-center">
                    <Box className="mb-6 flex justify-center">
                        <RocketLaunchIcon
                            sx={{ fontSize: 80 }}
                            color="primary"
                            className="animate-bounce"
                        />
                    </Box>

                    <Typography
                        variant="h2"
                        component="h1"
                        gutterBottom
                        className="font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"
                    >
                        Test Bench Application
                    </Typography>

                    <Typography
                        variant="h5"
                        color="text.secondary"
                        className="mb-8 max-w-2xl mx-auto"
                    >
                        A modern React + TypeScript starter with Material-UI, Tailwind CSS,
                        ESLint, and Prettier
                    </Typography>

                    <Box className="flex gap-4 justify-center flex-wrap">
                        <Button
                            variant="contained"
                            size="large"
                            className="px-8 py-3"
                        >
                            Get Started
                        </Button>
                        <Button
                            variant="outlined"
                            size="large"
                            className="px-8 py-3"
                        >
                            Learn More
                        </Button>
                    </Box>
                </Box>

                {/* Features Section */}
                <Box className="py-16">
                    <Typography
                        variant="h4"
                        component="h2"
                        className="text-center mb-12 font-bold"
                    >
                        Tech Stack
                    </Typography>

                    <Grid container spacing={4}>
                        <Grid item xs={12} md={4}>
                            <Card
                                className="h-full hover:shadow-xl transition-shadow duration-300"
                                elevation={2}
                            >
                                <CardContent className="text-center p-8">
                                    <CodeIcon
                                        sx={{ fontSize: 60 }}
                                        color="primary"
                                        className="mb-4"
                                    />
                                    <Typography variant="h5" component="h3" gutterBottom className="font-bold">
                                        React + TypeScript
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        Built with React 18 and TypeScript for type-safe,
                                        modern web development
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Card
                                className="h-full hover:shadow-xl transition-shadow duration-300"
                                elevation={2}
                            >
                                <CardContent className="text-center p-8">
                                    <SpeedIcon
                                        sx={{ fontSize: 60 }}
                                        color="secondary"
                                        className="mb-4"
                                    />
                                    <Typography variant="h5" component="h3" gutterBottom className="font-bold">
                                        Material-UI + Tailwind
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        Powerful UI components from MUI combined with
                                        Tailwind's utility-first CSS
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <Card
                                className="h-full hover:shadow-xl transition-shadow duration-300"
                                elevation={2}
                            >
                                <CardContent className="text-center p-8">
                                    <RocketLaunchIcon
                                        sx={{ fontSize: 60 }}
                                        color="primary"
                                        className="mb-4"
                                    />
                                    <Typography variant="h5" component="h3" gutterBottom className="font-bold">
                                        ESLint + Prettier
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        Code quality and formatting tools configured
                                        and ready to use
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>

                {/* Footer */}
                <Box className="py-8 text-center border-t border-gray-200 mt-16">
                    <Typography variant="body2" color="text.secondary">
                        Built with ❤️ using Vite + React + TypeScript
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}

export default App
