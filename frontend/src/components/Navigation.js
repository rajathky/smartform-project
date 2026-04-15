import React from 'react';
import { Box, Container, HStack, Heading, Button } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';

function Navigation() {
  return (
    <Box bg="white" shadow="sm" borderBottom="1px" borderColor="gray.200">
      <Container maxW="container.xl">
        <HStack justify="space-between" py={4}>
          <HStack spacing={8}>
            <Heading as="h1" size="lg" color="purple.600">
              SmartForm
            </Heading>
            <HStack spacing={6} display={{ base: 'none', md: 'flex' }}>
              <Button as={RouterLink} to="/" variant="ghost">
                Forms
              </Button>
            </HStack>
          </HStack>
        </HStack>
      </Container>
    </Box>
  );
}

export default Navigation;
