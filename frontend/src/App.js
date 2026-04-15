import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, Container, Heading, VStack } from '@chakra-ui/react';
import BuilderPage from './pages/BuilderPage';
import FormPage from './pages/FormPage';
import AnalyticsPage from './pages/AnalyticsPage';
import Navigation from './components/Navigation';

function App() {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    const savedForms = localStorage.getItem('smartforms');
    if (savedForms) {
      setForms(JSON.parse(savedForms));
    }
  }, []);

  const saveForms = (updatedForms) => {
    setForms(updatedForms);
    localStorage.setItem('smartforms', JSON.stringify(updatedForms));
  };

  return (
    <Router>
      <Box bg="gray.50" minH="100vh">
        <Navigation />
        <Container maxW="container.xl" py={8}>
          <Routes>
            <Route path="/" element={<BuilderPage forms={forms} setForms={saveForms} />} />
            <Route path="/form/:formId" element={<FormPage forms={forms} />} />
            <Route path="/analytics/:formId" element={<AnalyticsPage forms={forms} />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  );
}

export default App;
